/**
 * Media upload/download helpers for Lanxin.
 */
import type { LansengerMediaType } from "../types.js";
/** Detect media type from URL or mime type. */
export declare function getMediaType(url: string, mimeType?: string): LansengerMediaType;
/** Extract file extension from a URL. */
export declare function getFileExtension(url: string): string;
/** Download a URL to a file in workspace directory. Returns path and cleanup flag. */
export declare function downloadToTempFile(url: string, userId?: string): Promise<{
    path: string;
    isTemp: boolean;
}>;
/** Upload an image to Lanxin and return the image_key. */
export declare function uploadImage(appToken: string, filePath: string): Promise<string>;
/** Upload a file to Lanxin and return the file_key. */
export declare function uploadFile(appToken: string, filePath: string, filename: string, fileType?: "stream" | "opus" | "mp4" | "pdf" | "doc" | "xls" | "ppt"): Promise<string>;
/** Clean up a temp file. */
export declare function cleanupTemp(filePath: string, isTemp: boolean): void;
