"""Lansenger (蓝信) channel implementation for nanobot."""

import asyncio
import base64
import json
import threading
import time
from collections import OrderedDict
from dataclasses import dataclass
from typing import Any, Literal

import httpx
from loguru import logger
from pydantic import Field

from nanobot.bus.events import OutboundMessage
from nanobot.bus.queue import MessageBus
from nanobot.channels.base import BaseChannel
from nanobot.config.schema import Base


class LansengerConfig(Base):
    """Lansenger channel configuration."""

    enabled: bool = False
    app_id: str = ""
    app_secret: str = ""
    encrypt_key: str = ""
    api_gateway_url: str = "https://open.e.lanxin.cn/open/apigw"
    allow_from: list[str] = Field(default_factory=list)
    group_policy: Literal["open", "mention"] = "mention"
    streaming: bool = False


@dataclass
class _TokenEntry:
    token: str
    acquired_at: float
    expires_in: int  # seconds


class _TokenManager:
    """Thread-safe cached app token fetcher."""

    _TOKEN_REFRESH_MARGIN = 300  # refresh 5 minutes before expiry

    def __init__(self) -> None:
        self._cache: dict[str, _TokenEntry] = {}
        self._lock = asyncio.Lock()

    def _is_expired(self, entry: _TokenEntry) -> bool:
        return time.monotonic() >= entry.acquired_at + entry.expires_in - self._TOKEN_REFRESH_MARGIN

    async def get_token(self, config: LansengerConfig) -> str:
        key = f"{config.app_id}:{config.app_secret}"
        async with self._lock:
            entry = self._cache.get(key)
            if entry and not self._is_expired(entry):
                return entry.token
            token, expires_in = await self._fetch_token(config)
            self._cache[key] = _TokenEntry(
                token=token,
                acquired_at=time.monotonic(),
                expires_in=expires_in,
            )
            return token

    async def _fetch_token(self, config: LansengerConfig) -> tuple[str, int]:
        url = (
            f"{config.api_gateway_url}/v1/apptoken/create"
            f"?grant_type=client_credential"
            f"&appid={config.app_id}"
            f"&secret={config.app_secret}"
        )
        async with httpx.AsyncClient(verify=False) as client:
            resp = await client.get(url, timeout=30)
            resp.raise_for_status()
            data = resp.json()
        if data.get("errCode") != 0:
            raise RuntimeError(f"Token fetch failed: {data.get('errMsg')}")
        token = data["data"]["appToken"]
        expires_in = int(data["data"].get("expiresIn", 7200))
        logger.debug("Lansenger token refreshed, expires_in={}", expires_in)
        return token, expires_in


def _decrypt_payload(encrypted_b64: str, encrypt_key: str) -> str:
    """AES-256-CBC decrypt using Lansenger's key derivation."""
    from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
    data = base64.b64decode(encrypted_b64)
    key = base64.b64decode(encrypt_key + "=" * (-len(encrypt_key) % 4))
    iv = key[:16]
    cipher = Cipher(algorithms.AES(key), modes.CBC(iv))
    dec = cipher.decryptor()
    decrypted = dec.update(data) + dec.finalize()
    # Remove PKCS7 padding
    pad_len = decrypted[-1]
    return decrypted[:-pad_len].decode("utf-8")


def _parse_events(frame: dict, encrypt_key: str) -> list[dict]:
    """Return the events list from a raw WebSocket frame dict."""
    if "dataEncrypt" in frame and encrypt_key:
        try:
            plain = _decrypt_payload(frame["dataEncrypt"], encrypt_key)
            frame = json.loads(plain)
        except Exception as e:
            logger.warning("Lansenger: failed to decrypt frame: {}", e)
            return []
    return frame.get("events") or []


_MSG_TYPE_LABELS = {
    "image": "[图片]",
    "video": "[视频]",
    "file": "[文件]",
    "voice": "[语音]",
    "sticker": "[表情]",
    "card": "[名片]",
}


def _extract_event_fields(event: dict) -> dict | None:
    """
    Extract normalised fields from a single Lansenger event dict.

    Returns a dict with keys: sender_id, chat_id, chat_type, msg_id, text, msg_type
    or None if the event type is not a message we handle.
    """
    event_type = event.get("eventType") or event.get("type") or ""
    if event_type not in ("bot_private_message", "account_message", "bot_group_message"):
        return None

    # Data is nested as event["data"]["data"] in practice
    inner = event.get("data") or {}
    data = inner.get("data") or inner

    sender_id = data.get("from") or data.get("senderId") or "unknown"
    msg_id = (
        event.get("id")
        or data.get("messageId")
        or data.get("msgId")
        or f"msg_{int(time.time() * 1000)}"
    )
    msg_type = data.get("msgType") or "text"

    if event_type == "bot_group_message":
        chat_type = "group"
        chat_id = data.get("groupId") or data.get("chatId") or sender_id
    else:
        chat_type = "p2p"
        chat_id = sender_id

    # Extract text content
    msg_data = data.get("msgData") or {}
    if msg_type == "text":
        text = (msg_data.get("text") or {}).get("content", "") or data.get("content", "")
    elif msg_type == "position":
        pos = msg_data.get("position") or {}
        text = f"[位置] {pos.get('name', '未知位置')}"
    else:
        text = _MSG_TYPE_LABELS.get(msg_type, f"[{msg_type}]")

    return {
        "sender_id": sender_id,
        "chat_id": chat_id,
        "chat_type": chat_type,
        "msg_id": msg_id,
        "msg_type": msg_type,
        "text": text,
    }


async def _send_private(config: LansengerConfig, token: str, user_id: str, text: str) -> bool:
    """Send a text message to a Lansenger user (private/p2p)."""
    url = f"{config.api_gateway_url}/v1/bot/messages/create?app_token={token}"
    body = {
        "userIdList": [user_id],
        "msgType": "formatText",
        "msgData": {"formatText": {"formatType": 1, "text": text}},
    }
    try:
        async with httpx.AsyncClient(verify=False) as client:
            resp = await client.post(url, json=body, timeout=30)
            resp.raise_for_status()
            data = resp.json()
        if data.get("errCode") != 0:
            logger.error("Lansenger send_private error: {}", data.get("errMsg"))
            return False
        logger.debug("Lansenger send_private ok, msgId={}", data.get("data", {}).get("msgId"))
        return True
    except Exception as e:
        logger.error("Lansenger send_private exception: {}", e)
        return False


async def _send_group(config: LansengerConfig, token: str, group_id: str, text: str) -> bool:
    """Send a text message to a Lansenger group."""
    url = f"{config.api_gateway_url}/v1/messages/group/create?app_token={token}"
    body = {
        "groupId": group_id,
        "msgType": "formatText",
        "msgData": {"formatText": {"formatType": 1, "text": text}},
    }
    try:
        async with httpx.AsyncClient(verify=False) as client:
            resp = await client.post(url, json=body, timeout=30)
            resp.raise_for_status()
            data = resp.json()
        if data.get("errCode") != 0:
            logger.error("Lansenger send_group error: {}", data.get("errMsg"))
            return False
        logger.debug("Lansenger send_group ok, msgId={}", data.get("data", {}).get("msgId"))
        return True
    except Exception as e:
        logger.error("Lansenger send_group exception: {}", e)
        return False
