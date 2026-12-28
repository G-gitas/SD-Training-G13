import { describe, it, expect } from 'vitest';
import { createDataSource } from '../src/infra/data-source';

/**
 * 冒烟测试（骨架阶段唯一的测试）：
 * 证明「依赖装好了 + DataSource 能初始化 + 能关闭」这条链路是通的。
 * 这不是验收测试，不对应任何 AC——第 2 轮签字后才开始写真正的 AC 验收测试。
 */
describe('骨架冒烟', () => {
  it('DataSource 能用 :memory: 初始化并关闭', async () => {
    const ds = createDataSource(':memory:');
    await ds.initialize();
    expect(ds.isInitialized).toBe(true);
    await ds.destroy();
    expect(ds.isInitialized).toBe(false);
  });
});
