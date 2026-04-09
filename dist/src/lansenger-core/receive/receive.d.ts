/**
 * Lanxin message receive handler.
 *
 * Supports two connection modes:
 * - WebSocket: long connection (default)
 * - Webhook: HTTP server for event callbacks
 */
interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
import type { ResolvedLansengerAccount, LansengerSendResult } from "../index.js";
/** Options for the Lanxin provider. */
export type LansengerProviderOptions = {
    account: ResolvedLansengerAccount;
    config: ClawdbotConfig;
    log: {
        info: (msg: string) => void;
        error: (msg: string) => void;
        debug?: (msg: string) => void;
    };
    abortSignal?: AbortSignal;
    statusSink?: (patch: Record<string, unknown>) => void;
};
/** Start the Lanxin provider (WebSocket or Webhook). Returns a stop function. */
export declare function startLansengerProvider(options: LansengerProviderOptions): Promise<{
    stop: () => void;
}>;
/** Internal handler context. */
type MessageHandlerContext = {
    account: ResolvedLansengerAccount;
    config: ClawdbotConfig;
    log: LansengerProviderOptions["log"];
    thinkingThresholdMs: number;
    botNames?: string[];
    statusSink?: (patch: Record<string, unknown>) => void;
};
/** Handle a single incoming Lanxin message event. */
declare function handleIncomingMessage(event: Record<string, unknown>, ctx: MessageHandlerContext): Promise<void>;
export declare const __internal: {
    handleIncomingMessage: typeof handleIncomingMessage;
};
/**
 * Handle push notification from OpenClaw and send to Lanxin.
 * @param account - The resolved Lanxin account.
 * @param to - The recipient chat ID.
 * @param text - The message text.
 * @param log - Logger for debugging.
 * @returns The send result.
 */
export declare function handleOpenClawPush(account: ResolvedLansengerAccount, to: string, text: string, log: LansengerProviderOptions["log"]): Promise<LansengerSendResult>;
/**
 * Send a text message to a Lanxin chat for testing.
 */
export declare function sendTestTextMessage(chatId: string, text: string, appToken: string, log: LansengerProviderOptions["log"]): Promise<LansengerSendResult>;
interface PostOptions {
    timeout?: number;
    headers?: Record<string, string>;
}
interface ApiResponse<T = any> {
    data: T;
    status: number;
    headers: Record<string, string | string[] | undefined>;
}
/**
 * 使用原生 https 模块发送 POST 请求
 * @param url 请求地址
 * @param data 请求数据（会自动转换为 JSON 字符串）
 * @param options 可选配置项
 * @returns Promise<ApiResponse<T>>
 */
declare function postMsg<T = any>(url: string, data: Record<string, any> | string | Buffer, log: LansengerProviderOptions["log"], options?: PostOptions): Promise<ApiResponse<T>>;
export default postMsg;
