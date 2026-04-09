import { PairingManager } from '../pairing/pairing-manager';
import { OutboundMessageHandler, outboundMessageHandler } from './outbound-message-handler';
import { StandardMessageHandler, standardMessageHandler } from './standard-message-handler';
import { PairingMiddleware, pairingMiddleware } from './pairing-middleware';
import { SpecialMessageHandler, specialMessageHandler } from './special-message-handler';
export interface MiddlewareContext {
    message: any;
    userId: string;
    pairingManager?: PairingManager;
    [key: string]: any;
}
export type MiddlewareFunction = (context: MiddlewareContext, next: () => Promise<void>) => Promise<void>;
export declare class MiddlewareManager {
    private middlewares;
    use(middleware: MiddlewareFunction): void;
    run(context: MiddlewareContext): Promise<void>;
}
/**
 * Create middleware manager instance
 */
export declare function createMiddlewareManager(): MiddlewareManager;
export { OutboundMessageHandler, StandardMessageHandler, PairingMiddleware, SpecialMessageHandler, standardMessageHandler, pairingMiddleware, specialMessageHandler, outboundMessageHandler };
