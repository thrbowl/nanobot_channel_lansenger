/**
 * Message converter for Lanxin channel plugin.
 * Converts Lanxin message formats to OpenClaw message formats and vice versa.
 */
/**
 * OpenClaw message format
 */
export interface OpenClawMessage {
    chatId: string;
    senderId: string;
    text: string;
    messageId: string;
    chatType: "p2p" | "group";
    messageType: string;
    attachments?: Array<{
        type: string;
        url?: string;
        id?: string;
        name?: string;
    }>;
    mentions?: Array<{
        id: string;
        name: string;
    }>;
    timestamp?: string;
}
/**
 * Lanxin event type
 */
export type LanxinEventType = "account_message" | "dept_create" | "dept_modify" | "dept_delete" | "staff_create" | "staff_modify" | "staff_delete" | "app_install_org" | "app_uninstall_org" | "data_scope" | "user_logout" | "report_location" | "bot_private_message" | "bot_group_message" | "group_create_approve" | "staff_info";
/**
 * Lanxin event data structure
 */
export interface LanxinEvent {
    id: string;
    type: LanxinEventType;
    data: any;
    eventType?: LanxinEventType;
}
/**
 * Message converter class
 */
export declare class MessageConverter {
    /**
     * Convert Lanxin event to OpenClaw message
     * @param event - Lanxin event
     * @param accountId - Account ID
     * @returns OpenClaw message or null if not a message event
     */
    convertLanxinEventToOpenClawMessage(event: LanxinEvent, accountId: string): OpenClawMessage | null;
    /**
     * Convert private message event to OpenClaw message
     * @param event - Lanxin event
     * @param accountId - Account ID
     * @returns OpenClaw message
     */
    private convertPrivateMessage;
    /**
     * Convert group message event to OpenClaw message
     * @param event - Lanxin event
     * @param accountId - Account ID
     * @returns OpenClaw message
     */
    private convertGroupMessage;
    /**
     * Extract timestamp from Lanxin message data
     * @param data - Lanxin message data
     * @returns Timestamp string or undefined
     */
    private extractTimestamp;
    /**
     * Convert OpenClaw message to Lanxin message format
     * @param message - OpenClaw message
     * @returns Lanxin message format
     */
    convertOpenClawMessageToLanxinMessage(message: OpenClawMessage): any;
}
export declare const messageConverter: MessageConverter;
