/**
 * SDK exports for Lanxin plugin.
 *
 * Centralized exports from openclaw/plugin-sdk for easier maintenance.
 */
declare const emptyPluginConfigSchema: any, normalizeAccountId: any, applyAccountNameToChannelSection: any, deleteAccountFromConfigSection: any, setAccountEnabledInConfigSection: any, migrateBaseNameToDefaultAccount: any, formatPairingApproveHint: any, PAIRING_APPROVED_MESSAGE: any, addWildcardAllowFrom: any, DEFAULT_ACCOUNT_ID: any;
export { emptyPluginConfigSchema, normalizeAccountId, applyAccountNameToChannelSection, deleteAccountFromConfigSection, setAccountEnabledInConfigSection, migrateBaseNameToDefaultAccount, formatPairingApproveHint, PAIRING_APPROVED_MESSAGE, addWildcardAllowFrom, DEFAULT_ACCOUNT_ID, };
export interface ClawdbotPluginApi {
    register: (plugin: any) => void;
    getRuntime: () => any;
    getConfig: () => any;
}
export interface PluginRuntime {
    version: string;
    logger: any;
    config: any;
    storage: any;
    http: any;
}
export interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
export interface ChannelPlugin {
    id: string;
    name: string;
    icon: string;
    description: string;
    onInit: (runtime: PluginRuntime) => void;
    onDestroy: () => void;
    getAccountConfigSchema: () => any;
    getChannelConfigSchema: () => any;
    createDock: (accountId: string) => ChannelDock;
}
export interface ChannelDock {
    accountId: string;
    getAccountSnapshot: () => ChannelAccountSnapshot;
    getStatusIssues: () => ChannelStatusIssue[];
    getOnboardingAdapter: () => ChannelOnboardingAdapter;
}
export interface ChannelAccountSnapshot {
    id: string;
    name: string;
    avatar: string;
    status: string;
}
export interface ChannelStatusIssue {
    level: 'info' | 'warning' | 'error';
    message: string;
    action?: string;
}
export interface ChannelOnboardingAdapter {
    getWizardPrompter: () => WizardPrompter;
}
export interface WizardPrompter {
    prompt: (message: string, options: any) => Promise<any>;
    confirm: (message: string) => Promise<boolean>;
    select: (message: string, options: any[]) => Promise<any>;
}
