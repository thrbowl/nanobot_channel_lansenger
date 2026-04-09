interface PairingRequest {
    code: string;
    userId: string;
    staffId: string;
    createdAt: string;
}
export declare class PairingManager {
    private pairingData;
    constructor();
    generatePairingCode(): string;
    getExistingPairingCode(identifier: string): string | null;
    storePairingRequest(code: string, userId: string, staffId: string): void;
    getPairingRequest(code: string): PairingRequest | null;
    approveUser(staffId: string): void;
    isUserApproved(staffId: string): boolean;
    removePairingRequest(code: string): void;
    approvePairingRequest(code: string): boolean;
    getSessionByCode(code: string): {
        staffId: string;
    } | null;
}
export declare function createPairingManager(accountId?: string): PairingManager;
export {};
