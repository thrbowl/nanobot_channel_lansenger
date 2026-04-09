# tests/test_config.py
import pytest
from nanobot_channel_lansenger.channel import LansengerConfig

def test_config_defaults():
    cfg = LansengerConfig()
    assert cfg.enabled is False
    assert cfg.api_gateway_url == "https://open.e.lanxin.cn/open/apigw"
    assert cfg.group_policy == "mention"

def test_config_from_camel_case():
    cfg = LansengerConfig.model_validate({
        "appId": "myapp",
        "appSecret": "mysecret",
        "apiGatewayUrl": "https://custom.host/apigw",
    })
    assert cfg.app_id == "myapp"
    assert cfg.app_secret == "mysecret"
    assert cfg.api_gateway_url == "https://custom.host/apigw"
