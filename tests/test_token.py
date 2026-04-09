# tests/test_token.py
import pytest
import httpx
import respx
from nanobot_channel_lansenger.channel import LansengerConfig, _TokenManager

@respx.mock
@pytest.mark.asyncio
async def test_get_token_cached():
    config = LansengerConfig(app_id="app1", app_secret="sec1")
    url = f"{config.api_gateway_url}/v1/apptoken/create"
    respx.get(url).mock(return_value=httpx.Response(
        200, json={"errCode": 0, "data": {"appToken": "tok123", "expiresIn": 7200}}
    ))
    mgr = _TokenManager()
    t1 = await mgr.get_token(config)
    t2 = await mgr.get_token(config)
    assert t1 == "tok123"
    assert t2 == "tok123"
    assert respx.calls.call_count == 1
