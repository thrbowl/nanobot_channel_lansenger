/**
 * Meeting skill for Lanxin channel plugin.
 * Handles video meeting-related operations through Lanxin APIs.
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
 * Meeting skill interface.
 */
export interface MeetingSkill extends LanxinSkill {
    /**
     * Create a video meeting.
     * @param meeting - The meeting data.
     * @returns The result of the operation.
     */
    createMeeting(meeting: Meeting): Promise<MeetingResult>;
    /**
     * Get a meeting.
     * @param meetingId - The meeting ID.
     * @returns The meeting data.
     */
    getMeeting(meetingId: string): Promise<Meeting>;
    /**
     * Update a meeting.
     * @param meetingId - The meeting ID.
     * @param meeting - The updated meeting data.
     * @returns The result of the operation.
     */
    updateMeeting(meetingId: string, meeting: Meeting): Promise<MeetingResult>;
    /**
     * Delete a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    deleteMeeting(meetingId: string): Promise<MeetingResult>;
    /**
     * List meetings.
     * @param options - The query options.
     * @returns The list of meetings.
     */
    listMeetings(options?: MeetingListOptions): Promise<Meeting[]>;
    /**
     * Start a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    startMeeting(meetingId: string): Promise<MeetingResult>;
    /**
     * End a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    endMeeting(meetingId: string): Promise<MeetingResult>;
}
/**
 * Meeting data.
 */
export interface Meeting {
    /**
     * Meeting ID.
     */
    id?: string;
    /**
     * Meeting title.
     */
    title: string;
    /**
     * Meeting description.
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
     * Meeting password.
     */
    password?: string;
    /**
     * Whether the meeting is public.
     */
    isPublic?: boolean;
    /**
     * Meeting attendees.
     */
    attendees?: MeetingAttendee[];
    /**
     * Meeting type.
     */
    meetingType?: "video" | "audio" | "hybrid";
    /**
     * Meeting status.
     */
    status?: "scheduled" | "ongoing" | "ended" | "cancelled";
}
/**
 * Meeting attendee.
 */
export interface MeetingAttendee {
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
     * Whether the attendee is the host.
     */
    isHost?: boolean;
    /**
     * Attendee response status.
     */
    responseStatus?: "accepted" | "declined" | "tentative" | "needsAction";
}
/**
 * Meeting list options.
 */
export interface MeetingListOptions {
    /**
     * Start time (ISO 8601 format).
     */
    startTime?: string;
    /**
     * End time (ISO 8601 format).
     */
    endTime?: string;
    /**
     * Maximum number of meetings to return.
     */
    maxResults?: number;
    /**
     * Page token for pagination.
     */
    pageToken?: string;
    /**
     * Meeting status filter.
     */
    status?: "scheduled" | "ongoing" | "ended" | "cancelled";
}
/**
 * Meeting operation result.
 */
export interface MeetingResult {
    /**
     * Whether the operation was successful.
     */
    ok: boolean;
    /**
     * Meeting ID (if applicable).
     */
    meetingId?: string;
    /**
     * Meeting join URL (if applicable).
     */
    joinUrl?: string;
    /**
     * Error message (if applicable).
     */
    error?: string;
}
/**
 * Meeting skill implementation.
 */
export declare class MeetingSkillImpl implements MeetingSkill {
    private account;
    /**
     * Initialize the meeting skill.
     * @param account - The resolved Lanxin account.
     */
    initialize(account: ResolvedLansengerAccount): void;
    /**
     * Shutdown the meeting skill.
     */
    shutdown(): void;
    /**
     * Create a video meeting.
     * @param meeting - The meeting data.
     * @returns The result of the operation.
     */
    createMeeting(meeting: Meeting): Promise<MeetingResult>;
    /**
     * Get a meeting.
     * @param meetingId - The meeting ID.
     * @returns The meeting data.
     */
    getMeeting(meetingId: string): Promise<Meeting>;
    /**
     * Update a meeting.
     * @param meetingId - The meeting ID.
     * @param meeting - The updated meeting data.
     * @returns The result of the operation.
     */
    updateMeeting(meetingId: string, meeting: Meeting): Promise<MeetingResult>;
    /**
     * Delete a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    deleteMeeting(meetingId: string): Promise<MeetingResult>;
    /**
     * List meetings.
     * @param options - The query options.
     * @returns The list of meetings.
     */
    listMeetings(options?: MeetingListOptions): Promise<Meeting[]>;
    /**
     * Start a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    startMeeting(meetingId: string): Promise<MeetingResult>;
    /**
     * End a meeting.
     * @param meetingId - The meeting ID.
     * @returns The result of the operation.
     */
    endMeeting(meetingId: string): Promise<MeetingResult>;
}
