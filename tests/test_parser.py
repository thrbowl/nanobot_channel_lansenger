# tests/test_parser.py
import base64
import json
import pytest
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from nanobot_channel_lansenger.channel import _decrypt_payload, _parse_events, _extract_event_fields


def _make_encrypted(plain: str, key_b64: str) -> str:
    """Helper: AES-256-CBC encrypt for test setup."""
    key = base64.b64decode(key_b64 + "=" * (-len(key_b64) % 4))
    iv = key[:16]
    pad = 16 - len(plain.encode()) % 16
    padded = plain.encode() + bytes([pad] * pad)
    cipher = Cipher(algorithms.AES(key), modes.CBC(iv))
    enc = cipher.encryptor()
    return base64.b64encode(enc.update(padded) + enc.finalize()).decode()


ENCRYPT_KEY = "MTIzNDU2Nzg5MDEyMzQ1Ng"  # 16 raw bytes in base64 (without padding)


def test_decrypt_payload():
    plain = '{"events":[]}'
    encrypted = _make_encrypted(plain, ENCRYPT_KEY)
    result = _decrypt_payload(encrypted, ENCRYPT_KEY)
    assert result == plain


def test_parse_events_plain():
    frame = {"events": [{"eventType": "bot_private_message", "id": "1", "data": {}}]}
    events = _parse_events(frame, encrypt_key="")
    assert len(events) == 1


def test_parse_events_encrypted():
    payload = json.dumps({"events": [{"eventType": "bot_group_message", "id": "2", "data": {}}]})
    encrypted = _make_encrypted(payload, ENCRYPT_KEY)
    frame = {"dataEncrypt": encrypted}
    events = _parse_events(frame, encrypt_key=ENCRYPT_KEY)
    assert len(events) == 1


def test_extract_private_message_fields():
    event = {
        "id": "evt1",
        "eventType": "bot_private_message",
        "data": {
            "data": {
                "from": "user42",
                "msgType": "text",
                "msgData": {"text": {"content": "Hello!", "sendTime": 1000}},
            }
        },
    }
    fields = _extract_event_fields(event)
    assert fields["sender_id"] == "user42"
    assert fields["chat_id"] == "user42"
    assert fields["chat_type"] == "p2p"
    assert fields["text"] == "Hello!"
    assert fields["msg_id"] is not None


def test_extract_group_message_fields():
    event = {
        "id": "evt2",
        "eventType": "bot_group_message",
        "data": {
            "data": {
                "from": "user99",
                "groupId": "grp_abc",
                "msgType": "text",
                "msgData": {"text": {"content": "Hi group!"}},
            }
        },
    }
    fields = _extract_event_fields(event)
    assert fields["sender_id"] == "user99"
    assert fields["chat_id"] == "grp_abc"
    assert fields["chat_type"] == "group"
    assert fields["text"] == "Hi group!"


def test_extract_unknown_event_returns_none():
    event = {"eventType": "staff_info", "data": {}}
    assert _extract_event_fields(event) is None


def test_extract_image_message():
    event = {
        "id": "evt3",
        "eventType": "bot_private_message",
        "data": {"data": {"from": "user1", "msgType": "image", "msgData": {}}},
    }
    fields = _extract_event_fields(event)
    assert fields["text"] == "[图片]"
