/**
 * Lansenger开平数据处理器
 * 处理蓝信开平的消息接收、解密和格式解析
 */
import type { LansengerProviderOptions } from "../index.js";
/**
 * 解密蓝信加密消息
 * @param dataEncrypt - 加密的消息数据
 * @param encryptKey - 加密密钥
 * @param log - 日志记录器
 * @returns 解密后的消息字符串
 */
export declare function decryptLansengerMessage(dataEncrypt: string, encryptKey: string, log: LansengerProviderOptions["log"]): string;
/**
 * 解析蓝信消息事件
 * @param payload - 原始消息载荷
 * @param encryptKey - 加密密钥
 * @param log - 日志记录器
 * @returns 解析后的事件数组
 */
export declare function parseLansengerEvents(payload: any, encryptKey: string, log: LansengerProviderOptions["log"]): Array<Record<string, unknown>>;
/**
 * 提取蓝信消息数据
 * @param event - 蓝信事件
 * @returns 提取的消息数据
 */
export declare function extractLansengerMessageData(event: Record<string, unknown>): {
    chatId: string | undefined;
    messageId: string | undefined;
    messageType: string | undefined;
    text: string | undefined;
    chatType: string | undefined;
    senderId: string | undefined;
    mentions: unknown[] | undefined;
};
