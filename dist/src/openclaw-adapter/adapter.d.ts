/**
 * OpenClaw API adapter for version compatibility.
 * Handles different API versions of OpenClaw.
 */
export declare class OpenClawAdapter {
    private static instance;
    private isNewSdk;
    private constructor();
    static getInstance(): OpenClawAdapter;
    /**
     * Initialize adapter with runtime
     * @param runtime - Plugin runtime
     */
    init(runtime: any): void;
    /**
     * Check if using new SDK
     */
    isUsingNewSdk(): boolean;
    /**
     * Get appropriate SDK exports based on version
     */
    getSdk(): any;
    /**
     * Create plugin entry based on version
     */
    createPluginEntry(options: any): any;
    /**
     * Create channel plugin based on version
     */
    createChannelPlugin(options: any): any;
    /**
     * Create runtime store based on version
     */
    createRuntimeStore(options: any): any;
}
export declare const openClawAdapter: OpenClawAdapter;
