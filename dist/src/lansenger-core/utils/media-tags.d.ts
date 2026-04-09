/**
 * 解析 agent 文本输出中的 <lximg> <lxfile> 标签，构建发送队列。
 * 类似 qqbot 的 <qqimg> 解析，用于蓝信媒体发送。
 */
export type LanxinMediaTagKind = "image" | "file";
export type LanxinSendQueueItem = {
    type: "text";
    content: string;
} | {
    type: "image";
    path: string;
} | {
    type: "file";
    path: string;
};
/**
 * 解析文本中的 <lximg> <lxfile> 标签，返回发送队列。
 * 若无标签则返回 null，表示按普通文本发送。
 */
export declare function parseLanxinMediaTags(text: string): LanxinSendQueueItem[] | null;
