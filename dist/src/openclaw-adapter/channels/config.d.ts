/**
 * Configuration utilities for Lansenger channel
 */
interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
/**
 * Process allowFrom array to ensure it's a flat string array
 */
export declare const processAllowFrom: (currentAllowFrom: any) => string[];
/**
 * Parse token string into appId, appSecret, domain, and agentId
 */
export declare const parseToken: (token: string | undefined) => {
    appId: string | undefined;
    appSecret: string | undefined;
    domain: string | undefined;
    agentId: string | undefined;
};
/**
 * Validate token and domain format
 */
export declare const validateToken: (token: string | undefined) => {
    valid: boolean;
    error?: string;
};
/**
 * Apply account configuration for Lansenger channel
 */
export declare const applyAccountConfig: ({ cfg, accountId, input }: {
    cfg: any;
    accountId: string;
    input: any;
}) => ClawdbotConfig;
export {};
