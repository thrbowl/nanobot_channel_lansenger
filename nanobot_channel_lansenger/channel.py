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
    """AES-CBC decrypt using Lansenger's key derivation (key length determines AES-128/192/256)."""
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


class LansengerChannel(BaseChannel):
    """
    Lansenger (蓝信) channel for nanobot using WebSocket long connection.

    Requires:
    - app_id and app_secret from Lansenger Open Platform
    - Bot capability enabled on the app

    Configuration (nanobot config.json):
        channels:
          lansenger:
            enabled: true
            appId: "your_app_id"
            appSecret: "your_app_secret"
            encryptKey: ""          # optional AES encryption key
            apiGatewayUrl: "https://open.e.lanxin.cn/open/apigw"
            allowFrom: ["*"]        # user ids allowed, or ["*"] for all
            groupPolicy: "mention"  # "open" or "mention"
    """

    name = "lansenger"
    display_name = "Lansenger"

    _HEARTBEAT_INTERVAL = 55  # seconds
    _WS_URL_TTL = 7200        # seconds (2 hours)

    @classmethod
    def default_config(cls) -> dict[str, Any]:
        return LansengerConfig().model_dump(by_alias=True)

    def __init__(self, config: Any, bus: MessageBus) -> None:
        if isinstance(config, dict):
            config = LansengerConfig.model_validate(config)
        super().__init__(config, bus)
        self.config: LansengerConfig = config
        self._token_mgr = _TokenManager()
        self._ws_thread: threading.Thread | None = None
        self._loop: asyncio.AbstractEventLoop | None = None
        self._processed_ids: OrderedDict[str, None] = OrderedDict()
        self._ws_url_cache: str | None = None
        self._ws_url_expiry: float = 0.0

    async def _get_token(self) -> str:
        return await self._token_mgr.get_token(self.config)

    async def _get_ws_url(self) -> str:
        """Fetch and cache the Lansenger WebSocket endpoint URL."""
        if self._ws_url_cache and time.monotonic() < self._ws_url_expiry:
            return self._ws_url_cache

        url = f"{self.config.api_gateway_url}/v1/ws/endpoint/create"
        body = {"appId": self.config.app_id, "secret": self.config.app_secret}
        try:
            async with httpx.AsyncClient(verify=False) as client:
                resp = await client.post(url, json=body, timeout=30)
                resp.raise_for_status()
                data = resp.json()
            if data.get("errCode") == 0:
                ws_url = data["data"]["wsEndpoint"]
                self._ws_url_cache = ws_url
                self._ws_url_expiry = time.monotonic() + self._WS_URL_TTL
                logger.info("Lansenger WebSocket URL: {}", ws_url)
                return ws_url
            logger.warning("Lansenger WS endpoint error: {}, falling back", data.get("errMsg"))
        except Exception as e:
            logger.warning("Lansenger WS endpoint fetch failed: {}, falling back", e)

        # Fallback: derive WSS URL from API gateway
        wss_base = self.config.api_gateway_url.replace("http", "ws", 1).rstrip("/")
        fallback = f"{wss_base}/open-apis/im/v1/ws/{self.config.app_id}"
        self._ws_url_cache = fallback
        self._ws_url_expiry = time.monotonic() + 300
        logger.info("Lansenger WebSocket fallback URL: {}", fallback)
        return fallback

    def _is_duplicate(self, msg_id: str) -> bool:
        if msg_id in self._processed_ids:
            return True
        self._processed_ids[msg_id] = None
        while len(self._processed_ids) > 1000:
            self._processed_ids.popitem(last=False)
        return False

    def _should_handle_group(self, text: str) -> bool:
        if self.config.group_policy == "open":
            return True
        return True  # mention detection not available from WebSocket events alone

    def _on_event_sync(self, event: dict) -> None:
        """Bridge from WebSocket thread to async loop."""
        if self._loop and self._loop.is_running():
            asyncio.run_coroutine_threadsafe(self._on_event(event), self._loop)

    async def _on_event(self, event: dict) -> None:
        """Handle a single parsed Lansenger event."""
        fields = _extract_event_fields(event)
        if fields is None:
            return

        msg_id = fields["msg_id"]
        if self._is_duplicate(msg_id):
            logger.debug("Lansenger: duplicate message {}, skipping", msg_id)
            return

        if fields["chat_type"] == "group" and not self._should_handle_group(fields["text"]):
            return

        await self._handle_message(
            sender_id=fields["sender_id"],
            chat_id=fields["chat_id"],
            content=fields["text"],
            metadata={
                "msg_id": msg_id,
                "msg_type": fields["msg_type"],
                "chat_type": fields["chat_type"],
            },
        )

    def _run_ws_loop(self, ws_url: str) -> None:
        """Blocking WebSocket receive loop (runs in a daemon thread)."""
        import websockets.sync.client as ws_sync

        import ssl
        ssl_ctx = ssl.create_default_context()
        ssl_ctx.check_hostname = False
        ssl_ctx.verify_mode = ssl.CERT_NONE

        reconnect_delay = 5
        while self._running:
            try:
                logger.info("Lansenger: connecting to {}", ws_url)
                with ws_sync.connect(
                    ws_url,
                    ssl=ssl_ctx,
                    open_timeout=10,
                    ping_interval=self._HEARTBEAT_INTERVAL,
                    ping_timeout=10,
                ) as ws:
                    logger.info("Lansenger: WebSocket connected")
                    reconnect_delay = 5
                    while self._running:
                        try:
                            raw = ws.recv(timeout=self._HEARTBEAT_INTERVAL + 5)
                        except TimeoutError:
                            continue
                        try:
                            frame = json.loads(raw)
                        except json.JSONDecodeError:
                            logger.warning("Lansenger: invalid JSON frame")
                            continue
                        for ev in _parse_events(frame, self.config.encrypt_key):
                            self._on_event_sync(ev)
            except Exception as e:
                if not self._running:
                    break
                logger.warning("Lansenger: WebSocket error: {}. Reconnecting in {}s", e, reconnect_delay)
                time.sleep(reconnect_delay)
                reconnect_delay = min(reconnect_delay * 2, 60)

    async def start(self) -> None:
        """Start the Lansenger channel with WebSocket long connection."""
        if not self.config.app_id or not self.config.app_secret:
            logger.error("Lansenger: app_id and app_secret must be configured")
            return

        self._running = True
        self._loop = asyncio.get_running_loop()

        ws_url = await self._get_ws_url()

        self._ws_thread = threading.Thread(target=self._run_ws_loop, args=(ws_url,), daemon=True)
        self._ws_thread.start()
        logger.info("Lansenger: started (WebSocket long connection)")

        while self._running:
            await asyncio.sleep(1)

    async def stop(self) -> None:
        self._running = False
        logger.info("Lansenger: stopped")

    async def send(self, msg: OutboundMessage) -> None:
        """Send a message through Lansenger."""
        if not msg.content or not msg.content.strip():
            return
        try:
            token = await self._get_token()
            metadata = msg.metadata or {}
            chat_type = metadata.get("chat_type", "p2p")
            if chat_type == "group":
                await _send_group(self.config, token, msg.chat_id, msg.content)
            else:
                await _send_private(self.config, token, msg.chat_id, msg.content)
        except Exception as e:
            logger.error("Lansenger: send error: {}", e)
            raise
