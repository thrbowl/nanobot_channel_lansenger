/**
 * Configuration loader for Lanxin plugin.
 * Supports OpenClaw versions >= 2026.3.23
 */
import type { LansengerAccountConfig } from "../types.js";
/**
 * Load configuration using runtime API.
 * @param runtime - The runtime object
 * @returns The loaded configuration
 */
export declare function loadConfig(runtime: any): LansengerAccountConfig;
/**
 * Update configuration using runtime API.
 * @param runtime - The runtime object
 * @param config - The configuration to update
 */
export declare function updateConfig(runtime: any, config: LansengerAccountConfig): void;
