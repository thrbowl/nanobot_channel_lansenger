import { MiddlewareFunction } from './index';
export declare class SpecialMessageHandler {
    private static commands;
    static create(): MiddlewareFunction;
}
/**
 * Create special message handler instance
 */
export declare const specialMessageHandler: MiddlewareFunction;
