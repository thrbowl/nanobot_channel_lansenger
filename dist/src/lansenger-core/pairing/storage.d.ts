interface PairingData {
    pairingRequests: Record<string, PairingRequest>;
    approvedUsers: string[];
    lastUpdated: string;
}
interface PairingRequest {
    code: string;
    userId: string;
    staffId: string;
    createdAt: string;
}
/**
 * 从文件加载配对数据
 */
export declare function loadPairingData(): PairingData;
/**
 * 保存配对数据到文件
 */
export declare function savePairingData(pairingRequests: Record<string, PairingRequest>, approvedUsers: string[]): void;
export {};
