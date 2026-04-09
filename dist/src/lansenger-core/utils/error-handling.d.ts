/**
 * 错误处理工具 - 蓝信渠道插件的错误处理和日志记录功能。
 */
/**
 * 蓝信错误类型。
 */
export declare enum LansengerErrorType {
    /** 认证错误 */
    AUTHENTICATION = "AUTHENTICATION",
    /** API 错误 */
    API = "API",
    /** 配置错误 */
    CONFIGURATION = "CONFIGURATION",
    /** 网络错误 */
    NETWORK = "NETWORK",
    /** 验证错误 */
    VALIDATION = "VALIDATION",
    /** WebSocket 错误 */
    WEBSOCKET = "WEBSOCKET",
    /** 媒体错误 */
    MEDIA = "MEDIA",
    /** 未知错误 */
    UNKNOWN = "UNKNOWN"
}
/**
 * 蓝信错误类。
 */
export declare class LansengerError extends Error {
    /**
     * 错误类型。
     */
    type: LansengerErrorType;
    /**
     * 错误代码（如果有）。
     */
    code?: string;
    /**
     * 附加错误上下文。
     */
    context?: Record<string, any>;
    /**
     * 构造函数。
     * @param message - 错误消息。
     * @param type - 错误类型。
     * @param code - 错误代码（可选）。
     * @param context - 附加错误上下文（可选）。
     */
    constructor(message: string, type?: LansengerErrorType, code?: string, context?: Record<string, any>);
}
/**
 * 日志级别。
 */
export declare enum LogLevel {
    DEBUG = "DEBUG",
    INFO = "INFO",
    WARN = "WARN",
    ERROR = "ERROR",
    FATAL = "FATAL"
}
/**
 * OpenClaw 的日志接口。
 */
export interface OpenClawLog {
    info: (msg: string) => void;
    error: (msg: string) => void;
    debug?: (msg: string) => void;
}
/**
 * 日志记录器类。
 */
export declare class Logger {
    private openclawLog?;
    /**
     * 设置 OpenClaw 日志接口。
     * @param log - OpenClaw 日志接口。
     */
    setOpenClawLog(log: OpenClawLog): void;
    /**
     * 从调用栈中获取文件名和行号。
     * @returns 文件名和行号字符串。
     */
    private getCallerInfo;
    /**
     * 清理敏感信息，避免在日志中暴露。
     * @param context - 上下文对象。
     * @returns 清理后的上下文对象。
     */
    private sanitizeContext;
    /**
     * 格式化日志消息，确保没有换行符。
     * @param message - 日志消息。
     * @returns 格式化后的日志消息。
     */
    private formatMessage;
    /**
     * 在指定级别记录消息。
     * @param level - 日志级别。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    log(level: LogLevel, message: string, context?: Record<string, any>): void;
    /**
     * 记录调试消息。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    debug(message: string, context?: Record<string, any>): void;
    /**
     * 记录信息消息。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    info(message: string, context?: Record<string, any>): void;
    /**
     * 记录警告消息。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    warn(message: string, context?: Record<string, any>): void;
    /**
     * 记录错误消息。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    error(message: string, context?: Record<string, any>): void;
    /**
     * 记录致命错误消息。
     * @param message - 日志消息。
     * @param context - 附加上下文（可选）。
     */
    fatal(message: string, context?: Record<string, any>): void;
    /**
     * 记录错误对象。
     * @param error - 错误对象。
     * @param context - 附加上下文（可选）。
     */
    logError(error: Error, context?: Record<string, any>): void;
}
export declare const logger: Logger;
/**
 * 创建蓝信错误。
 * @param message - 错误消息。
 * @param type - 错误类型。
 * @param code - 错误代码（可选）。
 * @param context - 附加错误上下文（可选）。
 * @returns 蓝信错误实例。
 */
export declare function createLansengerError(message: string, type?: LansengerErrorType, code?: string, context?: Record<string, any>): LansengerError;
/**
 * 处理错误并记录日志。
 * @param error - 要处理的错误。
 * @param context - 附加上下文（可选）。
 * @returns 格式化的错误消息。
 */
export declare function handleError(error: Error, context?: Record<string, any>): string;
/**
 * 包装异步函数，添加错误处理。
 * @param fn - 要包装的异步函数。
 * @param context - 附加上下文（可选）。
 * @returns 包装后的函数。
 */
export declare function withErrorHandling<T extends (...args: any[]) => Promise<any>>(fn: T, context?: Record<string, any>): (...args: Parameters<T>) => Promise<ReturnType<T>>;
