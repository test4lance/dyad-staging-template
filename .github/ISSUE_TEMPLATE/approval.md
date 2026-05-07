---
name: 客户确认上线
about: 客户在此 issue 表达"我确认这个版本可以上线"
labels: ["approval-pending"]
---

## 客户确认 checklist

- [ ] 视觉设计已确认
- [ ] 内容结构已确认
- [ ] 域名已备案（国内站需要）

## 上线流程

运维 Agent 监听本 issue 的 [approved] 标签变更，标上后自动触发上线流程。

## 设计稿对应版本

git tag: v1.0.0（请填）
