/**
 * Calendar skill for Lanxin channel plugin.
 * Handles calendar-related operations through Lanxin APIs.
 */
import type { ResolvedLansengerAccount } from "../index.js";
/**
 * Lanxin skill interface.
 */
export interface LanxinSkill {
    /**
     * Initialize the skill.
     * @param account - The resolved Lanxin account.
     */
    initialize(account: ResolvedLansengerAccount): void;
    /**
     * Shutdown the skill.
     */
    shutdown(): void;
}
/**
 * Calendar skill interface.
 */
export interface CalendarSkill extends LanxinSkill {
    /**
     * Create a calendar event.
     * @param event - The event data.
     * @returns The result of the operation.
     */
    createEvent(event: CalendarEvent): Promise<CalendarResult>;
    /**
     * Get a calendar event.
     * @param eventId - The event ID.
     * @returns The event data.
     */
    getEvent(eventId: string): Promise<CalendarEvent>;
    /**
     * Update a calendar event.
     * @param eventId - The event ID.
     * @param event - The updated event data.
     * @returns The result of the operation.
     */
    updateEvent(eventId: string, event: CalendarEvent): Promise<CalendarResult>;
    /**
     * Delete a calendar event.
     * @param eventId - The event ID.
     * @returns The result of the operation.
     */
    deleteEvent(eventId: string): Promise<CalendarResult>;
    /**
     * List calendar events.
     * @param options - The query options.
     * @returns The list of events.
     */
    listEvents(options?: CalendarListOptions): Promise<CalendarEvent[]>;
}
/**
 * Calendar event data.
 */
export interface CalendarEvent {
    /**
     * Event ID.
     */
    id?: string;
    /**
     * Event title.
     */
    title: string;
    /**
     * Event description.
     */
    description?: string;
    /**
     * Start time (ISO 8601 format).
     */
    startTime: string;
    /**
     * End time (ISO 8601 format).
     */
    endTime: string;
    /**
     * Location.
     */
    location?: string;
    /**
     * Attendees.
     */
    attendees?: CalendarAttendee[];
    /**
     * Reminders.
     */
    reminders?: CalendarReminder[];
    /**
     * Event status.
     */
    status?: "confirmed" | "tentative" | "cancelled";
}
/**
 * Calendar attendee.
 */
export interface CalendarAttendee {
    /**
     * Attendee ID.
     */
    id: string;
    /**
     * Attendee name.
     */
    name?: string;
    /**
     * Attendee email.
     */
    email?: string;
    /**
     * Attendee response status.
     */
    responseStatus?: "accepted" | "declined" | "tentative" | "needsAction";
}
/**
 * Calendar reminder.
 */
export interface CalendarReminder {
    /**
     * Reminder minutes before the event.
     */
    minutes: number;
    /**
     * Reminder method.
     */
    method: "email" | "popup";
}
/**
 * Calendar list options.
 */
export interface CalendarListOptions {
    /**
     * Start time (ISO 8601 format).
     */
    startTime?: string;
    /**
     * End time (ISO 8601 format).
     */
    endTime?: string;
    /**
     * Maximum number of events to return.
     */
    maxResults?: number;
    /**
     * Page token for pagination.
     */
    pageToken?: string;
}
/**
 * Calendar operation result.
 */
export interface CalendarResult {
    /**
     * Whether the operation was successful.
     */
    ok: boolean;
    /**
     * Event ID (if applicable).
     */
    eventId?: string;
    /**
     * Error message (if applicable).
     */
    error?: string;
}
/**
 * Calendar skill implementation.
 */
export declare class CalendarSkillImpl implements CalendarSkill {
    private account;
    /**
     * Initialize the calendar skill.
     * @param account - The resolved Lanxin account.
     */
    initialize(account: ResolvedLansengerAccount): void;
    /**
     * Shutdown the calendar skill.
     */
    shutdown(): void;
    /**
     * Create a calendar event.
     * @param event - The event data.
     * @returns The result of the operation.
     */
    createEvent(event: CalendarEvent): Promise<CalendarResult>;
    /**
     * Get a calendar event.
     * @param eventId - The event ID.
     * @returns The event data.
     */
    getEvent(eventId: string): Promise<CalendarEvent>;
    /**
     * Update a calendar event.
     * @param eventId - The event ID.
     * @param event - The updated event data.
     * @returns The result of the operation.
     */
    updateEvent(eventId: string, event: CalendarEvent): Promise<CalendarResult>;
    /**
     * Delete a calendar event.
     * @param eventId - The event ID.
     * @returns The result of the operation.
     */
    deleteEvent(eventId: string): Promise<CalendarResult>;
    /**
     * List calendar events.
     * @param options - The query options.
     * @returns The list of events.
     */
    listEvents(options?: CalendarListOptions): Promise<CalendarEvent[]>;
}
