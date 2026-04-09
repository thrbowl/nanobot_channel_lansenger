/**
 * Send group messages to Lanxin.
 */
import type { LansengerSendResult, LansengerAccountConfig } from "../types.js";
/**
 * Send a message to a Lanxin group via smart bot.
 */
export declare function sendSmartBotGroupMessage(config: LansengerAccountConfig, groupId: string, msgType: string, msgData: Record<string, any>, options?: {
    userToken?: string;
    outlines?: string;
    entryId?: string;
}): Promise<LansengerSendResult>;
/**
 * Send a text message to a Lanxin group via smart bot.
 */
export declare function sendSmartBotGroupTextMessage(config: LansengerAccountConfig, groupId: string, text: string, options?: {
    userToken?: string;
    outlines?: string;
    entryId?: string;
}): Promise<LansengerSendResult>;
/**
 * Send a message to a Lanxin chat via webhook bot.
 */
export declare function sendWebhookBotMessage(config: LansengerAccountConfig, hookToken: string, msgType: string, msgData: Record<string, any>): Promise<LansengerSendResult>;
