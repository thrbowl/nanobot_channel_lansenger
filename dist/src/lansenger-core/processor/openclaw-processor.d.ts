import { MiddlewareContext } from '../middleware/index';
export declare class OpenClawProcessor {
    private middlewareManager;
    constructor();
    process(context: MiddlewareContext): Promise<void>;
}
export declare function createOpenClawProcessor(): OpenClawProcessor;
