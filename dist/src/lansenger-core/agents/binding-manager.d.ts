/**
 * Binding manager for Lanxin bots and OpenClaw agents
 */
/**
 * Bot-Agent binding interface
 */
export interface BotAgentBinding {
    botId: string;
    agentId: string;
    lastUpdated: string;
}
/**
 * Binding manager class
 */
export declare class BindingManager {
    private bindings;
    constructor();
    /**
     * Bind a bot to an agent
     */
    bindBotToAgent(botId: string, agentId: string): void;
    /**
     * Get agent ID for a bot
     */
    getBotAgent(botId: string): string;
    /**
     * Get all bindings
     */
    getAllBindings(): BotAgentBinding[];
    /**
     * Remove a binding
     */
    removeBinding(botId: string): void;
    /**
     * Check if a bot has a binding
     */
    hasBinding(botId: string): boolean;
}
export declare function createBindingManager(): BindingManager;
export declare function getBindingManager(): BindingManager;
