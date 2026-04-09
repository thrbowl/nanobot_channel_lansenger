/**
 * 状态处理工具类
 */
import type { ResolvedLansengerAccount } from "../../lansenger-core/index.js";
/**
 * 默认运行时状态
 */
export declare const defaultRuntime: {
    accountId: string;
    running: boolean;
    lastStartAt: any;
    lastStopAt: any;
    lastError: any;
};
/**
 * 构建渠道摘要
 * @param snapshot 账户快照
 * @returns 渠道摘要
 */
export declare function buildChannelSummary({ snapshot }: {
    snapshot: any;
}): {
    configured: any;
    tokenSource: any;
    running: any;
    mode: any;
    lastStartAt: any;
    lastStopAt: any;
    lastError: any;
    probe: any;
    lastProbeAt: any;
};
/**
 * 探测账户状态
 * @param account 账户
 * @param timeoutMs 超时时间
 * @returns 探测结果
 */
export declare function probeAccount({ account, timeoutMs }: {
    account: ResolvedLansengerAccount;
    timeoutMs: number;
}): Promise<import("../../lansenger-core/types.js").LansengerProbeResult>;
/**
 * 构建账户快照
 * @param account 账户
 * @param runtime 运行时状态
 * @returns 账户快照
 */
export declare function buildAccountSnapshot({ account, runtime }: {
    account: ResolvedLansengerAccount;
    runtime: any;
}): {
    accountId: string;
    name: string;
    enabled: boolean;
    configured: boolean;
    tokenSource: import("../../lansenger-core/types.js").LansengerTokenSource;
    running: any;
    lastStartAt: any;
    lastStopAt: any;
    lastError: any;
    mode: string;
    botType: import("../../lansenger-core/types.js").LansengerBotType;
    lastInboundAt: any;
    lastOutboundAt: any;
    dmPolicy: string;
    appId: string;
};
