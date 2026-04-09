/**
 * Send media messages to Lanxin.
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
 * Send an image message from a file path
 */
export declare function sendImageMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, imagePath: string): Promise<LansengerSendResult>;
/**
 * Send a file message from a file path
 */
export declare function sendFileMessage(botType: LansengerBotType, config: LansengerAccountConfig, to: string, filePath: string): Promise<LansengerSendResult>;
