/**
 * Send text messages to Lanxin.
 */
import type { LansengerSendResult, LansengerBotType, LansengerAccountConfig } from "../types.js";
/**
 * Send a text message to a Lanxin user via smart bot.
 */
export declare function sendSmartBotPrivateMessage(config: LansengerAccountConfig, userId: string, text: string, msgType?: "text" | "formatText", formatType?: number): Promise<LansengerSendResult>;
/**
 * Send a format text message (e.g., Markdown) to a Lanxin user.
 */
export declare function sendSmartBotFormatTextMessage(config: LansengerAccountConfig, userId: string, text: string, formatType?: number): Promise<LansengerSendResult>;
/**
 * Send a text message to a Lanxin chat based on bot type.
 */
export declare function sendTextMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, text: string, options?: {
    hookToken?: string;
    isGroup?: boolean;
    msgType?: "formatText" | "text";
    formatType?: number;
}): Promise<LansengerSendResult>;
/**
 * Send a message to Lanxin from OpenClaw push notification.
 * @param config - The account config.
 * @param to - The recipient chat ID.
 * @param text - The message text.
 * @returns The send result.
 */
export declare function sendFromOpenClawPush(config: LansengerAccountConfig, to: string, text: string): Promise<LansengerSendResult>;
