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
