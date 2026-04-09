# nanobot-channel-lansenger

[蓝信（Lansenger）](https://www.lanxin.cn) channel plugin for [nanobot](https://github.com/HKUDS/nanobot)。

通过 WebSocket 长连接接入蓝信企业消息平台，无需公网 IP 或 Webhook。

---

## 安装

```bash
pip install nanobot-channel-lansenger
```

或从源码安装（开发模式）：

```bash
git clone <this-repo>
cd openclaw-channel-lansenger
pip install -e .
```

---

## 蓝信平台配置

在使用前，需要在蓝信 PC 客户端（版本 ≥ 9.5.50）或开放平台创建应用并开启机器人能力：

1. 打开蓝信 PC 客户端 → 个人机器人 → 创建机器人
2. 记录 `AppID` 和 `AppSecret`（以及 `API Gateway URL`）
3. （可选）如需消息加密，开启并记录 `EncryptKey`

---

## nanobot 配置

在 nanobot 的 `config.json` 中添加 `lansenger` 节点：

```json
{
  "channels": {
    "lansenger": {
      "enabled": true,
      "appId": "your_app_id",
      "appSecret": "your_app_secret",
      "encryptKey": "",
      "apiGatewayUrl": "https://open.e.lanxin.cn/open/apigw",
      "allowFrom": ["user_id_1", "user_id_2"],
      "groupPolicy": "mention"
    }
  }
}
```

### 配置项说明

| 配置项 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| `enabled` | bool | 是 | `false` | 是否启用此 channel |
| `appId` | string | 是 | — | 蓝信应用的 AppID |
| `appSecret` | string | 是 | — | 蓝信应用的 AppSecret |
| `encryptKey` | string | 否 | `""` | 消息加密密钥（留空表示不加密） |
| `apiGatewayUrl` | string | 否 | `https://open.e.lanxin.cn/open/apigw` | API 网关地址（私有化部署时修改） |
| `allowFrom` | list | 是 | `[]` | 允许交互的用户 ID 列表，填 `["*"]` 允许所有人 |
| `groupPolicy` | string | 否 | `"mention"` | 群聊策略：`"open"` 响应所有群消息，`"mention"` 仅响应 @ 机器人的消息 |

---

## allowFrom 用法

```json
"allowFrom": ["*"]
```
允许所有用户（适合内部测试）。

```json
"allowFrom": ["zhangsan", "lisi"]
```
只允许指定员工 ID 的用户（蓝信事件中的 `from` 字段）。

---

## 私有化部署

修改 `apiGatewayUrl` 为您的内网地址：

```json
"apiGatewayUrl": "https://lanxin.your-company.com/open/apigw"
```

插件会自动将 `http(s)://` 转换为 `ws(s)://` 用于 WebSocket 连接，无需额外配置。

---

## 启动

```bash
nanobot --config config.json
```

启动成功后日志输出：

```
Lansenger WebSocket URL: wss://...
Lansenger: started (WebSocket long connection)
```

---

## 工作原理

```
蓝信服务器
    │  WebSocket 长连接（心跳 55s，断线自动重连）
    ▼
LansengerChannel
    │  解析事件 / AES-CBC 解密（可选）/ 去重
    ▼
nanobot MessageBus → AI Agent
    ▼
LansengerChannel.send()
    │  私聊：POST /v1/bot/messages/create
    │  群聊：POST /v1/messages/group/create
    ▼
蓝信服务器
```

---

## 支持的消息类型

| 类型 | 接收处理 |
|------|----------|
| `text` | 提取文本，传给 AI |
| `image` | 转为 `[图片]` |
| `video` | 转为 `[视频]` |
| `file` | 转为 `[文件]` |
| `voice` | 转为 `[语音]` |
| `position` | 转为 `[位置] 地点名` |
| 其他 | 转为 `[类型名]` |

发送目前仅支持**文本消息**（`formatText` 格式，支持 Markdown）。

---

## 常见问题

**Q: 机器人收不到消息？**
- 检查 `appId` / `appSecret` 是否正确
- 确认蓝信应用已开启机器人能力
- 查看 nanobot 日志中是否有连接错误

**Q: 某个用户发消息没有响应？**
- 检查 `allowFrom` 列表，确认该用户 ID 已加入，或设为 `["*"]`

**Q: 私有化部署连接失败？**
- 确认 `apiGatewayUrl` 填写的是正确的内网 API 网关地址
- 检查网络是否可达该地址

---

## 开发 & 测试

```bash
pip install -e .
pip install pytest respx pytest-asyncio
pytest tests/ -v
```
