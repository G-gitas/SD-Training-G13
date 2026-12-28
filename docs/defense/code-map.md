# 代码导览图（答辩指认用）

> 本文件是结项交付物 C3，答辩时教师会指定人对着这里指认代码。
> 骨架阶段先放目录树；每轮签字后把本轮新增的实体类、关键文件说明补进来（见《项目骨架与数据设计指南》§5）。

## 1. 当前目录树（半天 2 开工前，骨架阶段）

```text
SD-Training-G13/
├─ package.json              # 4 个脚本：check / lint / test / verify
├─ tsconfig.json            # 开 experimentalDecorators
├─ vitest.config.ts          # node 环境
├─ .gitignore
├─ src/
│  ├─ entities/             # 带装饰器的实体类（表结构唯一真源；当前为空，等第 2 轮签字后增量）
│  ├─ domain/               # 纯业务规则 + Zod 输入校验（不 import infra）
│  ├─ use-cases/            # 用例入口：一个业务动作一个函数
│  ├─ infra/
│  │  └─ data-source.ts    # 全项目唯一 DataSource 组装处（better-sqlite3 + synchronize: true）
│  └─ cli.ts                # CLI 入口：命令解析 + 初始化 DataSource（本项目为命令行版）
├─ tests/
│  ├─ smoke.test.ts        # 骨架冒烟测试（不对应 AC）
│  └─ unit/                 # 单元测试（有逻辑的实现必须先红后绿）
└─ docs/
   ├─ 选题说明.md
   └─ defense/code-map.md  # 本文件
```

## 2. 技术栈固定项（来自 PRD §8）

- 语言：TypeScript（Node.js ≥ 22）
- 数据库：SQLite + TypeORM（Code First，`synchronize: true`），驱动 `better-sqlite3`
- 输入校验：Zod
- 测试：Vitest
- 交付形态：CLI（命令行），不做图形界面

## 3. 逐轮增量记录（每轮签字后补）

| 轮次 | 新增实体类 | 新增关键文件 | 被哪条 AC 逼出来 |
|---|---|---|---|
| iter-02 | （待签字后补） | | |
| iter-03 | | | |
| iter-05 | | | |
| iter-06 | | | |
