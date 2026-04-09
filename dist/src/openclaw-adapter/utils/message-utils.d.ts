/**
 * 消息处理工具类
 */
import type { ResolvedLansengerAccount, LansengerBotType } from "../../lansenger-core/index.js";
/**
 * 标准化蓝信消息目标
 * @param raw 原始目标字符串
 * @returns 标准化后的目标字符串
 */
export declare function normalizeLansengerMessagingTarget(raw: string): string | undefined;
/**
 * 从账户配置中获取机器人类型
 * @param account 解析后的蓝信账户
 * @returns 机器人类型
 */
export declare function getBotType(account: ResolvedLansengerAccount): LansengerBotType;
