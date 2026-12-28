import { DataSource } from 'typeorm';

/**
 * 全项目唯一的数据库组装处。
 *
 * 规矩（见 templates/项目骨架与数据设计指南.md §3）：
 * - 每轮闸门签字后，把本轮需要的实体类追加进 entities 数组；
 * - synchronize: true 会按实体类自动建表 / 加列，不手写 DDL；
 * - dropSchema 永远是 false（禁止清空数据）。
 *
 * 现在 entities 是空数组——骨架阶段不建任何实体，等第 2 轮闸门签字后再长出来。
 */
export function createDataSource(database = ':memory:'): DataSource {
  return new DataSource({
    type: 'better-sqlite3',
    database,
    entities: [], // ← 每轮新增实体类就追加到这里
    synchronize: true,
    dropSchema: false,
  });
}
