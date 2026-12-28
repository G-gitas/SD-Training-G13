import { createDataSource } from './infra/data-source';

/**
 * CLI 入口（命令行版，不做图形界面）。
 *
 * 骨架阶段：只验证「能初始化数据库 → 能关闭」这条链路通。
 * 真正的命令解析与业务动作，等第 2 轮闸门签字后再写（见 AGENTS.md 硬规矩）。
 */
export async function main(): Promise<void> {
  const ds = createDataSource();
  await ds.initialize(); // synchronize: true 会按实体类自动建表（当前无实体，空库）
  // 骨架阶段不注册任何命令；后续在这里解析 argv、调用 src/use-cases/。
  await ds.destroy();
}

// 直接被 `node` 运行时才启动；被测试 import 时不自动执行。
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
