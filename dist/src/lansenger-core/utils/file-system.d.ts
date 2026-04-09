/**
 * File system utilities for Lanxin plugin
 * All fs operations are encapsulated here
 */
/**
 * Get storage file path for pairing data
 */
export declare function getStorageFilePath(): string;
/**
 * Read file synchronously
 */
export declare function readFile(filePath: string): string;
/**
 * Write file synchronously
 */
export declare function writeFile(filePath: string, content: string): void;
/**
 * Check if file exists
 */
export declare function fileExists(filePath: string): boolean;
/**
 * Create directory recursively
 */
export declare function createDirectory(dirPath: string): void;
