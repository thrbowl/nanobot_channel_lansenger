/**
 * Staff information utilities for Lanxin channel plugin.
 * Handles fetching and processing staff information from Lanxin API.
 */
import type { LansengerAccountConfig, StaffInfo } from "../index.js";
/**
 * Fetch staff information from Lanxin API
 * @param config - Lanxin account config
 * @param staffId - Staff ID to fetch information for
 * @returns Promise with staff information or null if error
 */
export declare function fetchStaffInfo(config: LansengerAccountConfig, staffId: string): Promise<StaffInfo | null>;
