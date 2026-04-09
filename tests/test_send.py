# tests/test_send.py
import pytest
import httpx
import respx
from nanobot_channel_lansenger.channel import LansengerConfig, _send_private, _send_group

BASE = "https://open.e.lanxin.cn/open/apigw"


@respx.mock
@pytest.mark.asyncio
async def test_send_private_text():
    config = LansengerConfig(app_id="a", app_secret="b")
    token = "tok"
    respx.post(f"{BASE}/v1/bot/messages/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"msgId": "m1"}})
    )
    result = await _send_private(config, token, "user42", "Hello!")
    assert result is True


@respx.mock
@pytest.mark.asyncio
async def test_send_group_text():
    config = LansengerConfig(app_id="a", app_secret="b")
    token = "tok"
    respx.post(f"{BASE}/v1/messages/group/create").mock(
        return_value=httpx.Response(200, json={"errCode": 0, "data": {"msgId": "m2"}})
    )
    result = await _send_group(config, token, "grp_abc", "Hello group!")
    assert result is True


@respx.mock
@pytest.mark.asyncio
async def test_send_private_api_error_returns_false():
    config = LansengerConfig(app_id="a", app_secret="b")
    token = "tok"
    respx.post(f"{BASE}/v1/bot/messages/create").mock(
        return_value=httpx.Response(200, json={"errCode": 100, "errMsg": "some error"})
    )
    result = await _send_private(config, token, "user42", "Hello!")
    assert result is False
