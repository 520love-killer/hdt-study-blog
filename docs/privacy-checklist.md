# 隐私检查清单

在将本项目上传到 GitHub 或部署到公开环境前，请逐项确认以下内容。

---

## 不上传敏感文件

- [ ] **不上传 `.env.local`** — 包含真实 API Key，已在 `.gitignore` 中排除
- [ ] **不上传 `.env`** — 环境变量文件，已在 `.gitignore` 中排除
- [ ] **不上传 `node_modules/`** — 依赖目录，已在 `.gitignore` 中排除
- [ ] **不上传 `.next/`** — Next.js 构建输出，已在 `.gitignore` 中排除
- [ ] **不上传 `.vercel/`** — Vercel 本地配置，已在 `.gitignore` 中排除
- [ ] **不上传日志文件** — `*.log`，已在 `.gitignore` 中排除
- [ ] **不上传 `.claude/`** — 本地 Claude Code 配置，已在 `.gitignore` 中排除

## 不泄露个人信息

- [ ] **不上传真实姓名** — 代码和文档中使用化名或通用称谓
- [ ] **不上传私人邮箱** — 使用 GitHub noreply 邮箱进行 Git 提交
- [ ] **不上传手机号** — 检查代码、注释、文档中是否出现
- [ ] **不上传身份证号** — 检查代码、注释、文档中是否出现
- [ ] **不上传家庭地址** — 检查代码、注释、文档中是否出现
- [ ] **不上传学校敏感信息** — 如学号、具体班级、内部系统等

## 不泄露密钥

- [ ] **不上传 API Key** — 检查代码中是否硬编码了 `sk-` 开头的字符串
- [ ] **不上传 Token** — 检查是否有 GitHub Token、JWT 等
- [ ] **不上传数据库密码** — 检查连接字符串和配置
- [ ] **不上传私钥** — 检查 `.pem`、`.key` 等文件

## 截图安全

- [ ] **不上传包含敏感信息的截图** — 如终端中显示 API Key、浏览器开发者工具暴露密钥等
- [ ] **不上传含个人隐私的截图** — 如个人主页显示真实信息、邮件内容等

## README 和文档检查

- [ ] **README 中不使用本地绝对路径** — 如 `D:\file\project\...` 应改为通用命令
- [ ] **README 中不展示真实密钥** — 示例中只写变量名
- [ ] **README 中不展示私人联系方式** — 使用 GitHub 主页或通用邮箱

## Git 提交前验证

执行以下命令确认安全：

```bash
# 查看即将提交的文件
git status

# 确认 .env.local 不在待提交列表中
git check-ignore -v .env.local

# 搜索代码中是否硬编码了 API Key
grep -r "sk-" app/ components/ lib/ --include="*.ts" --include="*.tsx"

# 搜索本地绝对路径
grep -r "D:\\" app/ components/ lib/ docs/ README.md
```

## 如果已泄露

如果发现敏感信息已经提交到 GitHub：

1. **立即撤销密钥** — 在对应平台（Moonshot、GitHub 等）重新生成 API Key / Token
2. **清理 Git 历史** — 使用 `git filter-repo` 或 BFG Repo-Cleaner 从历史记录中删除敏感信息
3. **强制推送** — `git push --force-with-lease` 更新远程仓库（注意：这会改写历史，协作者需谨慎）

> 警告：单纯在后续提交中删除文件无法从历史记录中抹除敏感信息，必须使用历史重写工具。
