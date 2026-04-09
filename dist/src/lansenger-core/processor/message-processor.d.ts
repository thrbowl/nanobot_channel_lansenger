/**
 * Message processor for Lanxin messages.
 * Determines which send module to use based on the received data structure.
 */
import type { LansengerSendResult, LansengerAccountConfig } from "../index.js";
/**
 * Process and send a message based on its structure.
 * @param config - The Lanxin account configuration.
 * @param to - The recipient chat ID.
 * @param payload - The message payload from OpenClaw.
 * @param isGroup - Whether the message is to a group.
 * @returns The send result.
 */
export declare function processAndSendMessage(config: LansengerAccountConfig, to: string, payload: unknown, isGroup: boolean): Promise<LansengerSendResult>;
