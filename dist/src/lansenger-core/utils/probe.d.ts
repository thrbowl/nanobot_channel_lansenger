/**
 * Lanxin API connectivity probe.
 *
 * Validates credentials by fetching a tenant_access_token.
 */
import type { LansengerProbeResult } from "../types.js";
/**
 * Probe the Lanxin API by fetching tenant_access_token.
 * This is the standard way to validate appId + appSecret.
 */
export declare function probeLansenger(appId: string, appSecret: string, timeoutMs?: number, apiGatewayUrl?: string): Promise<LansengerProbeResult>;
/**
 * Probe webhook bot connectivity.
 */
export declare function probeWebhookBot(hookToken: string, timeoutMs?: number, apiGatewayUrl?: string): Promise<LansengerProbeResult>;
