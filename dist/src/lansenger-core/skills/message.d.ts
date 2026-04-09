/**
 * Message skill for Lanxin channel plugin.
 * Handles sending and receiving messages through Lanxin APIs.
 */
import type { ResolvedLansengerAccount, LansengerSendResult } from "../index.js";
/**
 * Lanxin skill interface.
 */
export interface LanxinSkill {
    /**
     * Initialize the skill.
     * @param account - The resolved Lanxin account.
     */
    initialize(account: ResolvedLansengerAccount): void;
    /**
     * Shutdown the skill.
     */
    shutdown(): void;
}
/**
 * Message skill interface.
 */
export interface MessageSkill extends LanxinSkill {
    /**
     * Send a text message to a Lanxin chat.
     * @param to - The recipient ID (user or group).
     * @param text - The message text.
     * @param options - Additional options.
     * @returns The send result.
     */
    sendTextMessage(to: string, text: string, options?: MessageOptions): Promise<LansengerSendResult>;
    /**
     * Send a message to a Lanxin user via smart bot.
     * @param userId - The user ID.
     * @param text - The message text.
     * @returns The send result.
     */
    sendSmartBotPrivateMessage(userId: string, text: string): Promise<LansengerSendResult>;
    /**
     * Send a message to a Lanxin group via smart bot.
     * @param groupId - The group ID.
     * @param text - The message text.
     * @returns The send result.
     */
    sendSmartBotGroupMessage(groupId: string, text: string): Promise<LansengerSendResult>;
    /**
     * Send a message via webhook bot.
     * @param msgType - The message type.
     * @param msgData - The message data.
     * @returns The send result.
     */
    sendWebhookBotMessage(msgType: string, msgData: Record<string, any>): Promise<LansengerSendResult>;
}
/**
 * Message options.
 */
export interface MessageOptions {
    /**
     * Whether the recipient is a group.
     */
    isGroup?: boolean;
    /**
     * Additional context for the message.
     */
    context?: any;
}
/**
 * Message skill implementation.
 */
export declare class MessageSkillImpl implements MessageSkill {
    private account;
    /**
     * Initialize the message skill.
     * @param account - The resolved Lanxin account.
     */
    initialize(account: ResolvedLansengerAccount): void;
    /**
     * Shutdown the message skill.
     */
    shutdown(): void;
    /**
     * Send a text message to a Lanxin chat.
     * @param to - The recipient ID (user or group).
     * @param text - The message text.
     * @param options - Additional options.
     * @returns The send result.
     */
    sendTextMessage(to: string, text: string, options?: MessageOptions): Promise<LansengerSendResult>;
    /**
     * Send a message to a Lanxin user via smart bot.
     * @param userId - The user ID.
     * @param text - The message text.
     * @returns The send result.
     */
    sendSmartBotPrivateMessage(userId: string, text: string): Promise<LansengerSendResult>;
    /**
     * Send a message to a Lanxin group via smart bot.
     * @param groupId - The group ID.
     * @param text - The message text.
     * @returns The send result.
     */
    sendSmartBotGroupMessage(groupId: string, text: string): Promise<LansengerSendResult>;
    /**
     * Send a message via webhook bot.
     * @param msgType - The message type.
     * @param msgData - The message data.
     * @returns The send result.
     */
    sendWebhookBotMessage(msgType: string, msgData: Record<string, any>): Promise<LansengerSendResult>;
}
