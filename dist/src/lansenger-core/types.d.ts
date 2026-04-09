/**
 * 蓝信渠道插件 — 类型定义。
 */
/** 连接模式。"websocket" = 长连接, "webhook" = HTTP 回调, "https" = HTTPS 连接。 */
export type LansengerConnectionMode = "websocket" | "webhook" | "https";
/** 机器人类型。"smart" = 智能机器人, "webhook" = Webhook机器人. */
export type LansengerBotType = "smart" | "webhook";
/** 存储在 clawdbot.json channels.Lansenger 中的每账户配置 */
export type LansengerAccountConfig = {
    /** 此账户的可选显示名称。 */
    name?: string;
    /** 如果为 false，不启动此蓝信账户。默认：true。 */
    enabled?: boolean;
    /** 蓝信 App ID (cli_xxx)。 */
    appId?: string;
    /** 蓝信 App Secret。 */
    appSecret?: string;
    /** 机器人类型。默认："smart"。 */
    botType?: LansengerBotType;
    /** 连接模式。默认："websocket"。 */
    connectionMode?: LansengerConnectionMode;
    /** Webhook 服务器端口（仅 webhook 模式）。默认：3000。 */
    webhookPort?: number;
    /** Webhook URL 路径（仅 webhook 模式）。默认："/lanxin/events"。 */
    webhookPath?: string;
    /** Webhook 事件验证的加密密钥（可选）。 */
    encryptKey?: string;
    /** Webhook 事件验证的验证令牌（可选）。 */
    verificationToken?: string;
    /** Webhook 机器人令牌（Webhook 机器人必需）。 */
    hookToken?: string;
    /** 直接消息访问策略（默认：pairing）。 */
    dmPolicy?: "pairing" | "allowlist" | "open" | "disabled";
    /** DM 发送者的允许列表（蓝信用户 ID）。 */
    allowFrom?: Array<string | number>;
    /** API 网关 URL。 */
    apiGatewayUrl?: string;
    /** WebSocket 网关 URL。 */
    wssGatewayUrl?: string;
    /** API WebSocket 网关 URL。 */
    apiGatewayWssUrl?: string;
    /** Agent ID。 */
    agentId?: string;
    /** 新的凭据结构 */
    credentials?: {
        name?: string;
        appId?: string;
        appSecret?: string;
        appSecretFile?: string;
    };
    /** 会话设置 */
    conversation?: {
        allowFrom?: Array<string | number>;
        requireMention?: boolean;
        requirePrefix?: string;
        mentionBypassUsers?: string[];
        isolateContextPerUserInGroup?: boolean;
        rateLimit?: {
            enabled?: boolean;
            windowSeconds?: number;
            maxRequests?: number;
            burst?: number;
            bypassUsers?: string[];
            replyOnLimit?: boolean;
            limitMessage?: string;
        };
    };
    /** 回复设置 */
    reply?: {
        replyMode?: "text" | "markdown";
        maxChars?: number;
        tableMode?: "off" | "code";
        responsePrefix?: string;
        showToolStatus?: boolean;
        showToolResult?: boolean;
        thinking?: "off" | "minimal" | "low" | "medium" | "high";
        coalesce?: {
            enabled?: boolean;
            minChars?: number;
            maxChars?: number;
            idleMs?: number;
        };
    };
    /** 流式设置 */
    streaming?: {
        blockStreaming?: boolean;
        streamBlockTextToSession?: boolean;
    };
    /** 连接设置 */
    connection?: {
        apiGatewayUrl?: string;
        apiGatewayWssUrl?: string;
        botType?: LansengerBotType;
        connectionMode?: LansengerConnectionMode;
        webhookPort?: number;
        webhookPath?: string;
        hookToken?: string;
        webhookSecret?: string;
    };
    /** 测试模式设置 */
    testMode?: {
        /** 启用测试模式。启用后，接收到的消息将直接发送到 staffId。 */
        enabled?: boolean;
    };
};
/** 顶级蓝信配置部分 (channels.Lansenger)。 */
export type LansengerConfig = {
    /** 多账户映射。 */
    accounts?: Record<string, LansengerAccountConfig>;
    /** 多个账户存在时的默认账户 ID。 */
    defaultAccount?: string;
} & LansengerAccountConfig;
/** appId/appSecret 的解析方式。 */
export type LansengerTokenSource = "config" | "plugin" | "none";
/** 已解析并准备使用的账户。 */
export type ResolvedLansengerAccount = {
    accountId: string;
    name?: string;
    enabled: boolean;
    appId: string;
    appSecret: string;
    tokenSource: LansengerTokenSource;
    config: LansengerAccountConfig;
    agentId: string;
};
/** 通过蓝信 API 发送消息的结果。 */
export type LansengerSendResult = {
    ok: boolean;
    messageId?: string;
    error?: string;
};
/** 蓝信探测结果。 */
export type LansengerProbeResult = {
    ok: boolean;
    bot?: {
        name?: string;
        openId?: string;
    };
    error?: string;
    elapsedMs: number;
};
/** 媒体类型分类。 */
export type LansengerMediaType = "image" | "video" | "audio" | "file";
/** 蓝信支持的消息类型。 */
export type LansengerMsgType = "text" | "formatText" | "document" | "linkCard" | "appCard" | "oaCard" | "appArticles";
/** 智能机器人私聊消息请求。 */
export type SmartBotPrivateMessageRequest = {
    userIdList?: string[];
    departmentIdList?: string[];
    msgType: LansengerMsgType;
    msgData: Record<string, any>;
    entryId?: string;
};
/** 智能机器人群消息请求。 */
export type SmartBotGroupMessageRequest = {
    groupId: string;
    outlines?: string;
    msgType: "text" | "oacard";
    msgData: Record<string, any>;
    entryId?: string;
};
/** Webhook 机器人消息请求。 */
export type WebhookBotMessageRequest = {
    timestamp?: string;
    sign?: string;
    msgType: LansengerMsgType;
    msgData: Record<string, any>;
};
/** 员工信息接口 */
export interface StaffInfo {
    orgId: string;
    name: string;
    orgName: string;
    gender?: number;
    signature?: string;
    avatarUrl?: string;
    avatarId?: string;
    status: number;
    departments?: Array<{
        id: string;
        name: string;
        orderNumber?: number;
    }>;
}
