/**
 * Staff ID cache management for Lanxin channel plugin.
 * Caches staff IDs received from Lanxin events.
 */
/**
 * Staff information interface
 */
export interface StaffInfo {
    orgId: string;
    name: string;
    orgName: string;
    gender?: number;
    signature?: string;
    avatarUrl?: string;
    avatarId?: string;
    status: number;
    departments?: Array<{
        id: string;
        name: string;
        orderNumber?: number;
    }>;
}
/**
 * Staff cache interface
 */
interface StaffCache {
    /**
     * Set staff ID for an account
     */
    setStaffId(accountId: string, staffId: string): void;
    /**
     * Get staff ID for an account
     */
    getStaffId(accountId: string): string | undefined;
    /**
     * Set staff info for an account
     */
    setStaffInfo(accountId: string, staffInfo: StaffInfo): void;
    /**
     * Get staff info for an account
     */
    getStaffInfo(accountId: string): StaffInfo | undefined;
    /**
     * Clear staff ID for an account
     */
    clearStaffId(accountId: string): void;
    /**
     * Clear all staff IDs
     */
    clearAll(): void;
}
export declare const staffCache: StaffCache;
export {};
