import { MiddlewareFunction } from './index';
export declare class StandardMessageHandler {
    private static processedMessages;
    static create(): MiddlewareFunction;
    private static downloadMedia;
}
/**
 * Create standard message handler instance
 */
export declare const standardMessageHandler: MiddlewareFunction;
