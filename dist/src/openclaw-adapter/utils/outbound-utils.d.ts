interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
/**
 * 消息分块处理函数
 * @param text 消息文本
 * @param limit 每块的最大长度
 * @returns 分块后的消息数组
 */
export declare function chunker(text: string, limit: number): string[];
/**
 * 发送文本消息
 * @param to 目标用户ID
 * @param text 消息文本
 * @param accountId 账户ID
 * @param cfg 配置
 * @returns 发送结果
 */
export declare function sendText({ to, text, accountId, cfg }: {
    to: string;
    text: string;
    accountId?: string;
    cfg: ClawdbotConfig;
}): Promise<{
    channel: string;
    ok: boolean;
    messageId: string;
    error?: Error;
}>;
/**
 * 发送媒体消息
 * @param to 目标用户ID
 * @param text 消息文本
 * @param mediaUrl 媒体URL
 * @param accountId 账户ID
 * @param cfg 配置
 * @returns 发送结果
 */
export declare function sendMedia({ to, text, mediaUrl, accountId, cfg }: {
    to: string;
    text: string;
    mediaUrl: string;
    accountId?: string;
    cfg: ClawdbotConfig;
}): Promise<{
    channel: string;
    ok: boolean;
    messageId: string;
    error?: Error;
}>;
/**
 * 处理OpenClaw推送
 * @param to 目标用户ID
 * @param text 消息文本
 * @param accountId 账户ID
 * @param cfg 配置
 * @param log 日志记录器
 * @returns 发送结果
 */
export declare function push({ to, text, accountId, cfg, log }: {
    to: string;
    text: string;
    accountId?: string;
    cfg: ClawdbotConfig;
    log: {
        info: (msg: string) => void;
        error: (msg: string) => void;
        debug?: (msg: string) => void;
    };
}): Promise<{
    channel: string;
    ok: boolean;
    messageId: string;
    error?: Error;
}>;
export {};
