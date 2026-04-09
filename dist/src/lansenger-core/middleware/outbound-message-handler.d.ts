import { MiddlewareFunction } from './index';
export declare class OutboundMessageHandler {
    static create(): MiddlewareFunction;
}
/**
 * Create outbound message handler instance
 */
export declare const outboundMessageHandler: MiddlewareFunction;
