/**
 * Runtime store for Lansenger plugin
 * Uses adapter to create runtime store based on SDK version
 */
/**
 * Set Lansenger plugin runtime
 */
export declare function setLansengerRuntime(r: any): void;
/**
 * Get Lansenger plugin runtime (throws if not initialized)
 */
export declare function getLansengerRuntime(): any;
/**
 * Try to get Lansenger plugin runtime (returns null if not initialized)
 */
export declare function tryGetLansengerRuntime(): any;
