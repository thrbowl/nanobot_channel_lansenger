/**
 * Diagnostic issues collector for Lanxin channel.
 */
interface ChannelAccountSnapshot {
    id: string;
    name: string;
    avatar: string;
    status: string;
}
interface ChannelStatusIssue {
    channel: string;
    accountId: string;
    level: 'info' | 'warning' | 'error';
    message: string;
    action?: string;
}
/** Collect configuration issues for all Lanxin accounts. */
export declare function collectLansengerStatusIssues(accounts: ChannelAccountSnapshot[]): ChannelStatusIssue[];
export {};
