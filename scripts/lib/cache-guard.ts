const fs = require('node:fs') as typeof import('node:fs');

// 读取已有缓存里某个数组字段的条目数；缓存缺失或损坏都按 0（没有可保留的旧数据）处理。
function countCachedArray(cachePath: string, key: string): number {
  try {
    if (!fs.existsSync(cachePath)) return 0;
    const parsed = JSON.parse(fs.readFileSync(cachePath, 'utf8')) as Record<string, unknown>;
    const value = parsed ? parsed[key] : undefined;
    return Array.isArray(value) ? value.length : 0;
  } catch {
    return 0;
  }
}

export { countCachedArray };
