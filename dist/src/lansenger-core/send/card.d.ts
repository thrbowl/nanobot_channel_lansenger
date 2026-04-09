/**
 * Send card messages to Lanxin.
 */
import type { LansengerSendResult, LansengerBotType, LansengerAccountConfig } from "../types.js";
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
