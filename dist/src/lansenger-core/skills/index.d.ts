/**
 * 蓝信技能功能。
 */
export type { LanxinSkill, CalendarSkill, CalendarEvent, CalendarAttendee, CalendarReminder, CalendarListOptions, CalendarResult } from './calendar.js';
export { CalendarSkillImpl } from './calendar.js';
export type { MessageSkill, MessageOptions } from './message.js';
export { MessageSkillImpl } from './message.js';
export type { MeetingSkill, Meeting, MeetingAttendee, MeetingListOptions, MeetingResult } from './meeting.js';
export { MeetingSkillImpl } from './meeting.js';
export declare class SkillManager {
    private skills;
    /**
     * 注册一个技能。
     * @param name - 技能名称。
     * @param skill - 技能实例。
     */
    registerSkill(name: string, skill: any): void;
    /**
     * 根据名称获取技能。
     * @param name - 技能名称。
     * @returns 技能实例或 undefined。
     */
    getSkill(name: string): any;
    /**
     * 初始化所有技能。
     * @param account - 解析后的蓝信账户。
     */
    initializeSkills(account: any): void;
    /**
     * 关闭所有技能。
     */
    shutdownSkills(): void;
}
