/**
 * Lansenger API domain utilities.
 */
import type { LansengerAccountConfig } from "../types.js";
/**
 * Get the base API URL for Lansenger.
 * @param apiGatewayUrl - Optional custom API gateway URL.
 * @returns Base API URL.
 */
export declare function getLansengerApiBase(apiGatewayUrl?: string): string;
/**
 * Get the base API URL for Lansenger from account config.
 * @param config - The account config.
 * @returns Base API URL.
 */
export declare function getLansengerApiBaseFromConfig(config: LansengerAccountConfig): string;
/**
 * Get the API URL for smart bot operations.
 * @param apiGatewayUrl - Optional custom API gateway URL.
 * @returns Smart bot API URL.
 */
export declare function getSmartBotApiUrl(apiGatewayUrl?: string): string;
/**
 * Get the API URL for webhook bot operations.
 * @param apiGatewayUrl - Optional custom API gateway URL.
 * @returns Webhook bot API URL.
 */
export declare function getWebhookBotApiUrl(apiGatewayUrl?: string): string;
/**
 * Get the API URL for smart bot operations from account config.
 * @param config - The account config.
 * @returns Smart bot API URL.
 */
export declare function getSmartBotApiUrlFromConfig(config: LansengerAccountConfig): string;
/**
 * Get the API URL for webhook bot operations from account config.
 * @param config - The account config.
 * @returns Webhook bot API URL.
 */
export declare function getWebhookBotApiUrlFromConfig(config: LansengerAccountConfig): string;
