/**
 * 蓝信 API 服务 - 蓝信渠道插件的 API 调用封装。
 * 以分类结构封装所有蓝信开放平台 API 调用。
 */
import type { LansengerAccountConfig, LansengerSendResult, StaffInfo } from "../types.js";
/**
 * 基础 API 客户端类
 */
declare class ApiClient {
    /**
     * 获取应用令牌
     * @param config - 蓝信账户配置
     * @returns 应用令牌
     */
    protected getAppToken(config: LansengerAccountConfig): Promise<string>;
    /**
     * 发起 API 请求
     * @param config - 蓝信账户配置
     * @param endpoint - API 端点
     * @param options - 请求选项
     * @returns API 响应数据
     */
    protected fetchApi<T>(config: LansengerAccountConfig, endpoint: string, options?: RequestInit): Promise<T>;
}
/**
 * 员工 API 服务
 */
export declare class StaffApiService extends ApiClient {
    /**
     * 获取员工信息
     * @param config - 蓝信账户配置
     * @param staffId - 员工 ID
     * @returns 员工信息
     */
    getStaffInfo(config: LansengerAccountConfig, staffId: string): Promise<StaffInfo | null>;
}
/**
 * 消息 API 服务
 */
export declare class MessageApiService extends ApiClient {
    /**
     * 发送私聊消息
     * @param config - 蓝信账户配置
     * @param userId - 用户 ID
     * @param msgType - 消息类型
     * @param msgData - 消息数据
     * @returns 发送结果
     */
    sendPrivateMessage(config: LansengerAccountConfig, userId: string, msgType: string, msgData: any): Promise<LansengerSendResult>;
    /**
     * 发送群消息
     * @param config - 蓝信账户配置
     * @param groupId - 群 ID
     * @param msgType - 消息类型
     * @param msgData - 消息数据
     * @returns 发送结果
     */
    sendGroupMessage(config: LansengerAccountConfig, groupId: string, msgType: string, msgData: any): Promise<LansengerSendResult>;
}
/**
 * 群组 API 服务
 */
export declare class GroupApiService extends ApiClient {
    /**
     * 获取群列表
     * @param config - 蓝信账户配置
     * @returns 群列表
     */
    getGroups(config: LansengerAccountConfig): Promise<any[]>;
}
/**
 * 媒体 API 服务
 */
export declare class MediaApiService extends ApiClient {
    /**
     * 上传媒体文件
     * @param config - 蓝信账户配置
     * @param file - 要上传的文件
     * @param mediaType - 媒体类型 (VIDEO=1, IMAGE=2, AUDIO=3)
     * @returns 媒体 ID
     */
    uploadMedia(config: LansengerAccountConfig, file: Buffer | Blob, mediaType: string): Promise<string | null>;
    /**
     * 获取媒体文件下载 URL
     * @param config - 蓝信账户配置
     * @param mediaId - 媒体 ID
     * @returns 下载 URL
     */
    getMediaUrl(config: LansengerAccountConfig, mediaId: string): Promise<string | null>;
}
/**
 * 部门 API 服务
 */
export declare class DepartmentApiService extends ApiClient {
    /**
     * 获取部门信息
     * @param config - 蓝信账户配置
     * @param deptId - 部门 ID
     * @returns 部门信息
     */
    getDepartmentInfo(config: LansengerAccountConfig, deptId: string): Promise<any | null>;
    /**
     * 获取部门列表
     * @param config - 蓝信账户配置
     * @returns 部门列表
     */
    getDepartmentList(config: LansengerAccountConfig): Promise<any[]>;
}
/**
 * WebSocket API 服务
 */
export declare class WebSocketApiService extends ApiClient {
    /**
     * 创建 WebSocket 端点
     * @param config - 蓝信账户配置
     * @returns WebSocket 端点 URL
     */
    createWebSocketEndpoint(config: LansengerAccountConfig): Promise<string | null>;
}
/**
 * 蓝信 API 服务主类
 */
export declare class LansengerApiService {
    staff: StaffApiService;
    message: MessageApiService;
    group: GroupApiService;
    media: MediaApiService;
    department: DepartmentApiService;
    websocket: WebSocketApiService;
    constructor();
    /**
     * 获取应用令牌
     * @param config - 蓝信账户配置
     * @returns 应用令牌
     */
    getAppToken(config: LansengerAccountConfig): Promise<string>;
    /**
     * 蓝信 API 健康检查
     * @param config - 蓝信账户配置
     * @returns 健康状态
     */
    healthCheck(config: LansengerAccountConfig): Promise<boolean>;
}
export declare const lansengerApiService: LansengerApiService;
export {};
