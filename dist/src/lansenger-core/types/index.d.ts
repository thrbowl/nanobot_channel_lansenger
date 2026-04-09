/**
 * Type definitions for Lanxin extension
 */
export interface LansengerAccountConfig {
    appId: string;
    appSecret: string;
    encryptKey?: string;
    botType?: LansengerBotType;
    connectionMode?: 'websocket' | 'webhook';
    webhookPort?: number;
    webhookPath?: string;
    apiGatewayUrl?: string;
}
export interface LansengerConfig {
    accounts: LansengerAccountConfig[];
}
export type LansengerBotType = 'smart' | 'webhook';
export type LansengerTokenSource = 'app' | 'user';
export interface ResolvedLansengerAccount {
    accountId: string;
    appId: string;
    enabled: boolean;
    appSecret: string;
    tokenSource: LansengerTokenSource;
    config: LansengerAccountConfig;
}
export interface LansengerSendResult {
    ok: boolean;
    messageId?: string;
    error?: string;
}
export interface LansengerProviderOptions {
    account: ResolvedLansengerAccount;
    config: any;
    log: {
        info: (msg: string) => void;
        error: (msg: string) => void;
        debug?: (msg: string) => void;
    };
    abortSignal?: AbortSignal;
    statusSink?: (patch: Record<string, unknown>) => void;
}
export interface StaffInfo {
    userId: string;
    name: string;
    email?: string;
    department?: string;
}
