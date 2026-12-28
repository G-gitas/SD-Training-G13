# SD-Training-G13 · 校园活动报名与签到系统

> 软件开发项目实训 · 郑州经贸学院 大数据与人工智能学院
> 第 13 组（2 人）

## 选题

面向学院学生活动场景的活动报名与现场签到工具——设计与实现

让学院学生干部在组织讲座、比赛等学生活动时，把"收报名名单、防重复报名、控制名额、现场签到核对"
从人工核对 Excel 与群接龙，变成系统自动判定。

详见 `docs/选题说明.md`。

## 组成员

| 姓名 | 学号 | 角色 |
|---|---|---|
| （待填） | （待填） | （待填） |
| （待填） | （待填） | （待填） |

## 技术栈

- 语言：TypeScript（Node.js ≥ 22）
- 数据库：SQLite + TypeORM（Code First，`synchronize: true`）
- 输入校验：Zod
- 测试：Vitest
- 交付形态：CLI（命令行），不做图形界面

## 常用命令

```bash
pnpm install      # 安装依赖
pnpm check        # 类型检查
pnpm test         # 跑测试
pnpm verify       # 类型检查 + 测试（提交前必过）
```

## 课程流程

```bash
pi                # 进 Pi，用 /topic /needs /gate /approve /done
node tools/plan-check.mjs        # PRD ↔ 计划一致性
node tools/gate-check.mjs        # 签字是否有效
node tools/ac-coverage.mjs --iter N
node tools/spot-check.mjs --iter N
node tools/publish.mjs N
```
