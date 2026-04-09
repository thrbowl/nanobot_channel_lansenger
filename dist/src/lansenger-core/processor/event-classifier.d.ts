/**
 * Event classifier for Lanxin channel plugin.
 * Classifies and processes Lanxin subscription events based on event type.
 */
import type { LanxinEvent, LanxinEventType } from "./message-converter.js";
/**
 * Event handler interface
 */
export interface EventHandler {
    handle(event: LanxinEvent, accountId: string): Promise<any>;
}
/**
 * Event classifier class
 */
export declare class EventClassifier {
    private handlers;
    /**
     * Register event handler
     * @param eventType - Event type to handle
     * @param handler - Event handler
     */
    registerHandler(eventType: LanxinEventType, handler: EventHandler): void;
    /**
     * Classify and process event
     * @param event - Lanxin event
     * @param accountId - Account ID
     * @returns Process result
     */
    classifyAndProcess(event: LanxinEvent, accountId: string): Promise<any>;
    /**
     * Get registered event types
     * @returns Registered event types
     */
    getRegisteredEventTypes(): LanxinEventType[];
    /**
     * Get handlers for event type
     * @param eventType - Event type
     * @returns Event handlers
     */
    getHandlers(eventType: LanxinEventType): EventHandler[];
}
export declare const eventClassifier: EventClassifier;
