# dyad-staging-template

This is a minimal Next.js template used as a local staging repository for dyad.sh clients.

## 项目结构

- `app/page.tsx`：默认首页文案
- `app/[slug]/page.tsx`：示例动态路由页面
- `site.config.ts`：站点基础配置占位文件，由迁移后替换
- `app/layout.tsx` 与 `app/styles.css`：通用布局与样式
- `.github/ISSUE_TEMPLATE/approval.md`：审批用问题模板

## 快速开始

```bash
pnpm install
pnpm dev
```

## 构建

```bash
pnpm build
```

> 注意：这是模板仓库，`site.config.ts` 和内容文件可在迁移时被脚本自动替换。
