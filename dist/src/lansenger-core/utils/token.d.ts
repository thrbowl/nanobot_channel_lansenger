/**
 * Token management for Lanxin channel plugin.
 * Handles appToken acquisition, caching, and automatic refresh.
 */
import type { LansengerAccountConfig } from "../types.js";
/**
 * Token manager class.
 */
export declare class TokenManager {
    private cache;
    private refreshPromises;
    /**
     * Get a cache key for the given account config.
     * @param config - The account config.
     * @returns The cache key.
     */
    private getCacheKey;
    /**
     * Check if a token is expired.
     * @param item - The token cache item.
     * @returns Whether the token is expired.
     */
    private isTokenExpired;
    /**
     * Get an appToken for the given account config.
     * @param config - The account config.
     * @returns The appToken.
     */
    getAppToken(config: LansengerAccountConfig): Promise<string>;
    /**
     * Refresh the appToken for the given account config.
     * @param config - The account config.
     * @param cacheKey - The cache key.
     * @returns The new appToken.
     */
    private refreshAppToken;
    /**
     * Clear the token cache for the given account config.
     * @param config - The account config.
     */
    clearCache(config: LansengerAccountConfig): void;
    /**
     * Clear all token cache.
     */
    clearAllCache(): void;
}
export declare const tokenManager: TokenManager;
