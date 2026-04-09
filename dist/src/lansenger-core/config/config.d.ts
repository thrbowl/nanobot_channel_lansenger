/**
 * Configuration management for Lanxin channel plugin.
 * Centralizes all configuration-related functionality and defaults.
 */
import type { LansengerAccountConfig, LansengerBotType } from "../types.js";
/**
 * Default configuration values for Lanxin channel plugin.
 */
export declare const DEFAULT_CONFIG: {
    botType: LansengerBotType;
    webhookPort: number;
    webhookPath: string;
    apiGatewayUrl: string;
    dmPolicy: "pairing";
    allowFrom: string[];
};
/**
 * API endpoints configuration.
 */
export declare const API_ENDPOINTS: {
    auth: {
        tenantAccessToken: string;
        appToken: string;
    };
    smartBot: {
        privateMessage: string;
        groupMessage: string;
        groupsList: string;
        uploadMedia: string;
    };
    webhookBot: {
        message: string;
    };
    calendar: {
        createEvent: string;
        getEvent: string;
        updateEvent: string;
        deleteEvent: string;
        listEvents: string;
    };
    meeting: {
        createMeeting: string;
        getMeeting: string;
        updateMeeting: string;
        deleteMeeting: string;
        listMeetings: string;
        startMeeting: string;
        endMeeting: string;
    };
};
/**
 * Build a complete API URL from base URL and endpoint.
 * @param baseUrl - The base API URL.
 * @param endpoint - The API endpoint.
 * @param params - Optional parameters to replace in the endpoint.
 * @returns The complete API URL.
 */
export declare function buildApiUrl(baseUrl: string, endpoint: string, ...params: string[]): string;
/**
 * Get the WebSocket gateway URL from account config or use API gateway URL as default.
 * @param config - The account config.
 * @returns The WebSocket gateway URL.
 */
export declare function getWssGatewayUrl(config: LansengerAccountConfig): string;
/**
 * Get the API gateway URL from account config or use default.
 * @param config - The account config.
 * @returns The API gateway URL.
 */
export declare function getApiGatewayUrl(config: LansengerAccountConfig): string;
/**
 * Get the bot type from account config or use default.
 * @param config - The account config.
 * @returns The bot type.
 */
export declare function getBotType(config: LansengerAccountConfig): LansengerBotType;
/**
 * Get the webhook port from account config or use default.
 * @param config - The account config.
 * @returns The webhook port.
 */
export declare function getWebhookPort(config: LansengerAccountConfig): number;
/**
 * Get the webhook path from account config or use default.
 * @param config - The account config.
 * @returns The webhook path.
 */
export declare function getWebhookPath(config: LansengerAccountConfig): string;
/**
 * Get the DM policy from account config or use default.
 * @param config - The account config.
 * @returns The DM policy.
 */
export declare function getDmPolicy(config: LansengerAccountConfig): "pairing" | "allowlist" | "open" | "disabled";
/**
 * Get the allowFrom list from account config or use default.
 * @param config - The account config.
 * @returns The allowFrom list.
 */
export declare function getAllowFrom(config: LansengerAccountConfig): string[];
export { loadConfig, updateConfig } from "./config-loader.js";
