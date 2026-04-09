/**
 * Version detection utilities for OpenClaw.
 */
export declare class VersionDetector {
    /**
     * Parse version string into components.
     * @param version - Version string like "2026.3.23" or "2026.3.23-2"
     * @returns Version components
     */
    static parseVersion(version: string): {
        year: number;
        month: number;
        patch: number;
        build?: number;
    } | null;
    /**
     * Check if version is >= 2026.3.23-2
     * @param version - Version string
     * @returns true if version is >= 2026.3.23-2
     */
    static isVersion2026323_2OrLater(version: string): boolean;
    /**
     * Get OpenClaw version from runtime
     * @param runtime - Plugin runtime
     * @returns Version string or null
     */
    static getOpenClawVersion(runtime: any): string | null;
    /**
     * Check if current OpenClaw version supports new plugin SDK
     * @param runtime - Plugin runtime
     * @returns true if new SDK is supported
     */
    static isNewSdkSupported(runtime: any): boolean;
}
