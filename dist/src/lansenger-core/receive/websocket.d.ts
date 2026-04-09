/**
 * WebSocket client for Lanxin channel plugin.
 * Handles long connection to Lanxin API gateway for receiving messages.
 */
import type { ResolvedLansengerAccount } from "../types.js";
export interface MessageEvent {
    data: string;
}
export interface CloseEvent {
    code: number;
    reason: string;
    wasClean: boolean;
}
export interface Event {
}
export interface WebSocket {
    send(data: string): void;
    close(): void;
    ping(data?: Buffer | string, mask?: boolean, callback?: () => void): void;
    onopen: ((event: Event) => void) | null;
    onmessage: ((event: MessageEvent) => void) | null;
    onerror: ((event: Event) => void) | null;
    onclose: ((event: CloseEvent) => void) | null;
    onpong: ((data: Buffer) => void) | null;
}
/**
 * WebSocket client options
 */
export type WebSocketClientOptions = {
    account: ResolvedLansengerAccount;
    log: {
        info: (msg: string) => void;
        error: (msg: string) => void;
        debug?: (msg: string) => void;
        warn?: (msg: string) => void;
    };
    onMessage: (data: any) => void;
    onConnect?: () => void;
    onDisconnect?: (code: number, reason: string) => void;
    onError?: (error: any) => void;
    onpong?: () => void;
    statusSink?: (patch: Record<string, unknown>) => void;
};
/**
 * Mock WebSocket class for testing
 */
export declare class MockWebSocket {
    private url;
    private _onopen;
    private _onmessage;
    private _onerror;
    private _onclose;
    private accountId;
    private log;
    constructor(url: string, accountId: string, log: {
        info: (msg: string) => void;
    });
    send(data: string): void;
    close(): void;
    set onopen(callback: ((event: Event) => void) | null);
    set onmessage(callback: ((event: MessageEvent) => void) | null);
    set onerror(callback: ((event: Event) => void) | null);
    set onclose(callback: ((event: CloseEvent) => void) | null);
    private simulateMessage;
}
/**
 * WebSocket client class
 */
export declare class WebSocketClient {
    private ws;
    private reconnectInterval;
    private heartbeatInterval;
    private addressRefreshInterval;
    private options;
    private reconnectAttempts;
    private maxReconnectAttempts;
    private heartbeatIntervalMs;
    private addressRefreshIntervalMs;
    private connected;
    private currentWsUrl;
    private wsUrlExpiry;
    private ticketValidityMs;
    constructor(options: WebSocketClientOptions);
    /**
     * Get WebSocket URL from API or fallback to config
     */
    private getWebSocketUrl;
    /**
     * Connect to WebSocket
     */
    connect(forceNewUrl?: boolean): Promise<void>;
    /**
     * Start heartbeat
     */
    private startHeartbeat;
    /**
     * Stop heartbeat
     */
    private stopHeartbeat;
    /**
     * Attempt to reconnect WebSocket
     */
    private attemptReconnect;
    /**
     * Send message via WebSocket
     */
    send(data: string): void;
    /**
     * Close WebSocket connection
     */
    close(): void;
    /**
     * Start address refresh task
     */
    private startAddressRefresh;
    /**
     * Stop address refresh task
     */
    private stopAddressRefresh;
    /**
     * Check if WebSocket is connected
     */
    isConnected(): boolean;
}
/**
 * Create and start a WebSocket client
 */
export declare function createWebSocketClient(options: WebSocketClientOptions): Promise<{
    client: WebSocketClient;
    stop: () => void;
}>;
