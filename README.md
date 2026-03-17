# TimeKeeper - 时间管理助手

一个功能齐全的时间管理和任务跟踪应用程序，帮助用户提高工作效率和优化时间分配。

## 功能特性

- ✅ 用户认证系统（支持邮箱/密码、GitHub、Google 登录）
- ✅ 多语言支持（中文/英文）
- ✅ 响应式设计
- ✅ 深色/浅色主题切换
- ✅ 任务管理
- ✅ 时间追踪
- ✅ 数据分析和报告
- ✅ 项目管理

## 技术栈

- **前端**: Next.js 14 (App Router)
- **样式**: Tailwind CSS + shadcn/ui
- **数据库**: PostgreSQL (Prisma ORM)
- **认证**: NextAuth.js
- **国际化**: next-intl
- **UI组件**: shadcn/ui
- **部署**: Vercel

## 本地开发

### 环境要求

- Node.js 18+
- PostgreSQL 数据库

### 安装步骤

1. 克隆仓库：
```bash
git clone <your-repo-url>
cd timekeeperforzi
```

2. 安装依赖：
```bash
npm install
```

3. 配置环境变量：
```bash
cp .env.example .env.local
```

4. 编辑 `.env.local` 文件，填入数据库连接信息和 OAuth 应用凭据

5. 运行数据库迁移：
```bash
npx prisma generate
npx prisma db push
```

6. 启动开发服务器：
```bash
npm run dev
```

7. 在浏览器中打开 `http://localhost:3000`

## 部署到 Vercel

1. 将项目推送到 GitHub/GitLab/Bitbucket 仓库
2. 在 [Vercel](https://vercel.com) 上导入项目
3. 在环境变量部分配置以下变量：
   - `DATABASE_URL`: PostgreSQL 数据库连接字符串
   - `NEXTAUTH_SECRET`: NextAuth 密钥 (可通过 `openssl rand -base64 32` 生成)
   - `NEXTAUTH_URL`: 部署后的 URL
   - `GITHUB_ID` 和 `GITHUB_SECRET`: GitHub OAuth 应用凭据
   - `GOOGLE_CLIENT_ID` 和 `GOOGLE_CLIENT_SECRET`: Google OAuth 应用凭据
4. Vercel 会自动检测并部署 Next.js 应用

## 环境变量说明

- `DATABASE_URL`: 数据库连接字符串
- `NEXTAUTH_URL`: 应用 URL (开发环境为 `http://localhost:3000`)
- `NEXTAUTH_SECRET`: NextAuth 安全密钥
- `GITHUB_ID` / `GITHUB_SECRET`: GitHub OAuth 凭据
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: Google OAuth 凭据

## 数据库迁移

在生产环境中，当需要更新数据库模式时：

```bash
npx prisma migrate dev
```

## 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进项目！

## 许可证

MIT