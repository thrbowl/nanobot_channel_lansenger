/**
 * Lansenger account resolution — multi-account support.
 */
interface ClawdbotConfig {
    accounts: any;
    plugins: any;
    channels: any;
}
import type { ResolvedLansengerAccount } from "../lansenger-core/index.js";
/** List all configured Lansenger account IDs (falls back to ["default"]). */
export declare function listLansengerAccountIds(cfg: ClawdbotConfig): string[];
/** Resolve the default account ID. */
export declare function resolveDefaultLansengerAccountId(cfg: ClawdbotConfig): string;
/** Fully resolve a Lansenger account. */
export declare function resolveLansengerAccount(params: {
    cfg: ClawdbotConfig;
    accountId?: string | null;
}): ResolvedLansengerAccount;
/** List all enabled Lansenger accounts. */
export declare function listEnabledLansengerAccounts(cfg: ClawdbotConfig): ResolvedLansengerAccount[];
export {};
