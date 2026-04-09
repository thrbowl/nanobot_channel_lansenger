/**
 * Send messages to Lanxin — text and media.
 */
import type { LansengerSendResult, LansengerBotType, LansengerAccountConfig } from "../types.js";
/**
 * Upload media file to Lanxin server.
 */
export declare function uploadMediaFile(config: LansengerAccountConfig, file: Buffer | Blob, fileName: string, fileType: string): Promise<{
    ok: boolean;
    mediaId?: string;
    error?: string;
}>;
/**
 * Send an image message to a Lanxin user via smart bot.
 */
export declare function sendSmartBotPrivateImageMessage(config: LansengerAccountConfig, userId: string, mediaId: string): Promise<LansengerSendResult>;
/**
 * Send an image message to a Lanxin group via smart bot.
 */
export declare function sendSmartBotGroupImageMessage(config: LansengerAccountConfig, groupId: string, mediaId: string, options?: {
    userToken?: string;
    outlines?: string;
    entryId?: string;
}): Promise<LansengerSendResult>;
/**
 * Send a media message to a Lanxin chat based on bot type.
 */
export declare function sendMediaMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, mediaType: "image" | "file" | "voice" | "video", mediaId: string, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send a linkCard message to a Lanxin chat based on bot type.
 */
export declare function sendLinkCardMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, linkCard: {
    title: string;
    description?: string;
    iconLink?: string;
    link: string;
    pcLink?: string;
    fromName?: string;
    fromIconLink?: string;
}, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send an appCard message to a Lanxin chat based on bot type.
 */
export declare function sendAppCardMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, appCard: {
    headTitle?: string;
    headIconId?: string;
    headIconUrl?: string;
    isDynamic?: boolean;
    headStatusInfo?: {
        iconLink?: string;
        description: string;
        colour?: string;
    };
    bodyTitle: string;
    bodySubTitle?: string;
    bodyContent?: string;
    signature?: string;
    staffId?: string;
    fields?: Array<{
        key: string;
        value?: string;
    }>;
    links?: Array<{
        title: string;
        url: string;
    }>;
    cardLink?: string;
    pcCardLink?: string;
}, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send an oacard message to a Lanxin chat based on bot type.
 */
export declare function sendOaCardMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, oaCard: any, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send an appArticles message to a Lanxin chat based on bot type.
 */
export declare function sendAppArticlesMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, appArticles: Array<{
    title: string;
    description?: string;
    imageUrl: string;
    url: string;
}>, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send a system message to a Lanxin chat based on bot type.
 */
export declare function sendSystemMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, systemMessage: any, options?: {
    hookToken?: string;
    isGroup?: boolean;
}): Promise<LansengerSendResult>;
/**
 * Send a text message to a Lanxin user via smart bot.
 */
export declare function sendSmartBotPrivateMessage(config: LansengerAccountConfig, userId: string, text: string, options?: {
    msgType?: "formatText" | "text";
    formatType?: number;
}): Promise<LansengerSendResult>;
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
    msgType?: "formatText" | "text";
    formatType?: number;
}): Promise<LansengerSendResult>;
/**
 * Send a message to a Lanxin chat via webhook bot.
 */
export declare function sendWebhookBotMessage(config: LansengerAccountConfig, hookToken: string, msgType: string, msgData: Record<string, any>): Promise<LansengerSendResult>;
/**
 * Query smart bot's group list.
 */
export declare function getSmartBotGroups(config: LansengerAccountConfig, options?: {
    pageOffset?: number;
    pageSize?: number;
}): Promise<{
    ok: boolean;
    totalGroupIds?: number;
    groupIds?: string[];
    error?: string;
}>;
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
 * Process and send message with media tags.
 * @param botType - The bot type.
 * @param config - The account config.
 * @param to - The recipient chat ID.
 * @param text - The message text with media tags.
 * @param options - Optional parameters.
 * @returns The send result.
 */
export declare function sendMessageWithMediaTags(botType: LansengerBotType, config: LansengerAccountConfig, to: string, text: string, options?: {
    hookToken?: string;
    isGroup?: boolean;
    userId?: string;
    msgType?: "formatText" | "text";
    formatType?: number;
}): Promise<LansengerSendResult>;
/**
 * Send a message to Lanxin from OpenClaw push notification.
 * @param config - The account config.
 * @param to - The recipient chat ID.
 * @param text - The message text.
 * @param userId - The user ID for workspace directory.
 * @returns The send result.
 */
export declare function sendFromOpenClawPush(config: LansengerAccountConfig, to: string, text: string, userId?: string): Promise<LansengerSendResult>;
