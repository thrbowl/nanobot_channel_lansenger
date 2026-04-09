# tests/test_channel.py
import pytest
from unittest.mock import AsyncMock, MagicMock
from nanobot_channel_lansenger.channel import LansengerChannel, LansengerConfig
from nanobot.bus.queue import MessageBus
from nanobot.bus.events import OutboundMessage


def _make_channel(extra_config=None):
    config = {"enabled": True, "appId": "app1", "appSecret": "sec1", "allowFrom": ["*"]}
    if extra_config:
        config.update(extra_config)
    bus = MagicMock(spec=MessageBus)
    bus.publish_inbound = AsyncMock()
    return LansengerChannel(config, bus)


def test_channel_name():
    ch = _make_channel()
    assert ch.name == "lansenger"


def test_display_name():
    ch = _make_channel()
    assert ch.display_name == "Lansenger"


def test_default_config_has_required_keys():
    cfg = LansengerChannel.default_config()
    # default_config uses by_alias=True so camelCase keys
    assert "appId" in cfg or "app_id" in cfg
    assert cfg.get("enabled") is False


def test_is_duplicate_deduplicates():
    ch = _make_channel()
    assert ch._is_duplicate("msg1") is False
    assert ch._is_duplicate("msg1") is True
    assert ch._is_duplicate("msg2") is False


def test_is_duplicate_lru_eviction():
    ch = _make_channel()
    for i in range(1001):
        ch._is_duplicate(f"msg{i}")
    # After 1001 inserts, msg0 should have been evicted
    assert "msg0" not in ch._processed_ids


@pytest.mark.asyncio
async def test_on_event_dispatches_to_handle_message():
    ch = _make_channel()
    ch._handle_message = AsyncMock()
    event = {
        "id": "evt1",
        "eventType": "bot_private_message",
        "data": {"data": {"from": "user42", "msgType": "text", "msgData": {"text": {"content": "Hi"}}}},
    }
    await ch._on_event(event)
    ch._handle_message.assert_called_once()
    call_kwargs = ch._handle_message.call_args.kwargs
    assert call_kwargs["sender_id"] == "user42"
    assert call_kwargs["content"] == "Hi"


@pytest.mark.asyncio
async def test_on_event_skips_duplicate():
    ch = _make_channel()
    ch._handle_message = AsyncMock()
    event = {
        "id": "evt1",
        "eventType": "bot_private_message",
        "data": {"data": {"from": "user42", "msgType": "text", "msgData": {"text": {"content": "Hi"}}}},
    }
    await ch._on_event(event)
    await ch._on_event(event)  # duplicate
    assert ch._handle_message.call_count == 1


@pytest.mark.asyncio
async def test_send_routes_p2p(respx_mock):
    import httpx
    ch = _make_channel()
    respx_mock.get(url__regex="apptoken/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"appToken": "t1", "expiresIn": 7200}})
    )
    respx_mock.post(url__regex="bot/messages/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"msgId": "m1"}})
    )
    msg = OutboundMessage(channel="lansenger", chat_id="user42", content="Hi!")
    await ch.send(msg)


@pytest.mark.asyncio
async def test_send_routes_group(respx_mock):
    import httpx
    ch = _make_channel()
    respx_mock.get(url__regex="apptoken/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"appToken": "t1", "expiresIn": 7200}})
    )
    respx_mock.post(url__regex="messages/group/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"msgId": "m2"}})
    )
    msg = OutboundMessage(
        channel="lansenger", chat_id="grp_abc", content="Hi group!",
        metadata={"chat_type": "group"}
    )
    await ch.send(msg)
