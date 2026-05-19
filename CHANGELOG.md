# Changelog

## v1.2.1

### Fixed

- 修复 Agent 接入 Kimi / Moonshot 时 401 错误提示不清楚的问题
- 区分 Claude Code 的 Kimi Code 配置和网页 Agent 的 Moonshot API 配置
- 增强模型调用失败时的本地知识库 Mock 降级（401、429、网络异常均自动降级）
- 新增 Agent 环境变量诊断脚本 `npm run check:agent-env`
- 优化前端模式显示，在聊天中展示当前是模型模式还是 Mock 模式
- 修复 Agent 页面模型状态为动态获取，而非静态写死

### Security

- 避免在前端暴露 API Key
- 避免在服务端日志打印完整密钥，仅输出掩码
- 完善 .env.example 和 .gitignore

---

## v1.2.0

### Added

- 新增 AI Agent 知识库助手（`/agent` 页面）
- 支持 6 种 Agent 身份切换（学习老师、技术学长、代码导师、面试官、资料检索助手、AI Agent 教练）
- 支持本地知识库检索（关键词匹配 + 评分排序）
- 支持 RAG（检索增强生成）问答流程
- 支持 Mock 模式（无 API Key 时自动降级）
- 支持 Kimi / Moonshot API 配置接入
- 支持博客文章、资料库、项目数据作为知识库来源
- 新增回答来源链接展示（可点击跳转）
- 新增快捷问题按钮
- 新增 Agent 训练提示词模板文档
- 新增知识库状态和模型状态面板
- 新增 docs 文档目录（部署指南、Agent 指南、写作指南、技术栈、隐私清单）
- 新增 GitHub 展示级 README.md

### Existing

- Next.js 14 技术博客
- Markdown / MDX 博客写作
- 项目展示页
- 资料库页
- 关于我页面
- 深色科技风 UI
- Vercel 部署支持
