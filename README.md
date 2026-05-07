# Dyad Staging Template

这是 `main-monorepo` 搬运管线的 Dyad staging 模板仓库。

## 用途

- Dyad 以此模板为种子，为每个客户创建独立的 staging repo
- staging repo 完成设计后打 `v1.0.0` tag
- Migrator 通过 `pnpm migrator run` 自动搬运到 main-monorepo

## 使用方式

```bash
# 从模板创建新仓库（GitHub 界面：Use this template → Create a new repository）
# 或在本地：
git clone https://github.com/test4lance/dyad-staging-template.git dyad-staging-{client_code}
cd dyad-staging-{client_code}
pnpm install
pnpm dev
```

## 模板结构

```
├── app/
│   ├── [slug]/page.tsx    # 文章页占位
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 首页占位
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── approval.md     # 客户确认 template
├── next.config.mjs         # Next.js 配置（预设 output: 'export'）
├── package.json
├── site.config.ts          # 站点配置（migrator 会覆盖）
└── tsconfig.json
```

## 重要说明

- **请勿修改模板仓库本身** — 每次为客户创建新站时，使用 GitHub 的 "Use this template" 功能
- 设计完成后，打 tag 标识已确认版本：`git tag v1.0.0 && git push origin v1.0.0`
- 打 tag 后联系运维执行 migrator 搬运
