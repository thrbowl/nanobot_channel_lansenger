/**
 * OpenClaw消息处理器
 * 处理OpenClaw的消息格式和逻辑
 */
interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
import type { ResolvedLansengerAccount, LansengerProviderOptions } from "../lansenger-core/index.js";
/**
 * 构建OpenClaw入站消息上下文
 * @param chatId - 聊天ID
 * @param senderId - 发送者ID
 * @param text - 消息文本
 * @param messageId - 消息ID
 * @param chatType - 聊天类型
 * @param accountId - 账户ID
 * @param agentId - 代理ID
 * @returns 构建的入站上下文
 */
export declare function buildOpenClawInboundContext(chatId: string, senderId: string, text: string, messageId: string, chatType: string, accountId: string, agentId: string): any;
/**
 * 处理OpenClaw消息传递
 * @param payload - 消息载荷
 * @param chatId - 聊天ID
 * @param chatType - 聊天类型
 * @param account - 解析后的蓝信账户
 * @param config - Clawdbot配置
 * @param log - 日志记录器
 * @param statusSink - 状态更新函数
 * @returns 处理结果
 */
export declare function handleOpenClawMessage(payload: unknown, chatId: string, chatType: string, account: ResolvedLansengerAccount, config: ClawdbotConfig, log: LansengerProviderOptions["log"], statusSink: ((patch: Record<string, unknown>) => void) | undefined): Promise<void>;
/**
 * 处理OpenClaw推送通知
 * @param account - 解析后的蓝信账户
 * @param to - 接收者ID
 * @param text - 消息文本
 * @param log - 日志记录器
 * @returns 处理结果
 */
export declare function handleOpenClawPush(account: ResolvedLansengerAccount, to: string, text: string, log: LansengerProviderOptions["log"]): Promise<any>;
export {};
