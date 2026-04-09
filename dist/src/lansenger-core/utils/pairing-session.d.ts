/**
 * Pairing session management for Lanxin channel plugin.
 * Manages pairing codes and sessions for staff ID validation.
 */
/**
 * Pairing session interface
 */
export interface PairingSession {
    code: string;
    staffId: string;
    createdAt: number;
    accountId: string;
}
/**
 * Pairing session manager interface
 */
interface PairingSessionManager {
    /**
     * Create a new pairing session
     */
    createSession(accountId: string, staffId: string): PairingSession;
    /**
     * Get a pairing session by code
     */
    getSessionByCode(code: string): PairingSession | undefined;
    /**
     * Get a pairing session by staffId
     */
    getSessionByStaffId(accountId: string, staffId: string): PairingSession | undefined;
    /**
     * Delete a pairing session
     */
    deleteSession(code: string): void;
    /**
     * Clear all pairing sessions for an account
     */
    clearSessions(accountId: string): void;
    /**
     * Clear all pairing sessions
     */
    clearAllSessions(): void;
}
export declare const pairingSessionManager: PairingSessionManager;
export {};
