# VirtuaIdol - 虚拟偶像3D模型展示平台

## 项目概述

VirtuaIdol是一个基于Next.js的虚拟偶像3D模型展示平台，支持多种3D模型格式（包括PMX），提供实时渲染和交互功能。

## 主要功能

- **3D模型上传**: 支持GLTF、GLB、OBJ、FBX、STL、PMX等多种3D模型格式
- **实时渲染**: 基于WebGL的高性能渲染引擎
- **交互功能**: 支持旋转、缩放、材质更换等交互方式
- **PMX格式优化**: 专门针对PMX格式进行优化处理
- **主题切换**: 支持日间/夜间模式，优化的文字对比度
- **用户认证**: 集成NextAuth.js，支持多种登录方式

## 技术栈

- **前端框架**: Next.js 16.1.6 (App Router)
- **UI组件**: shadcn/ui + Radix UI
- **样式**: Tailwind CSS
- **认证**: NextAuth.js v4
- **数据库**: Prisma ORM
- **字体**: Google Fonts (Inter)
- **主题**: next-themes

## 部署指南

### Vercel部署步骤

1. **准备项目**
   ```bash
   # 确保所有依赖已安装
   npm install
   
   # 构建项目
   npm run build
   ```

2. **连接到Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用GitHub账号登录
   - 点击"Add New Project"

3. **导入项目**
   - 选择"Import Git Repository"
   - 选择您的GitHub仓库
   - Vercel会自动检测Next.js项目

4. **配置环境变量**
   在Vercel项目设置中添加以下环境变量：
   
   ```
   # NextAuth配置
   NEXTAUTH_URL=https://yourdomain.vercel.app
   NEXTAUTH_SECRET=your-secure-random-secret-key
   
   # OAuth提供商（可选）
   GITHUB_ID=your-github-client-id
   GITHUB_SECRET=your-github-client-secret
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   
   # 数据库连接（如果使用数据库）
   DATABASE_URL=your-database-connection-string
   ```

5. **部署设置**
   - Framework Preset: Next.js
   - Root Directory: `./` (或根据实际情况调整)
   - Build Command: `npm run build`
   - Output Directory: `.next`

6. **部署**
   - 点击"Deploy"按钮
   - 等待部署完成
   - Vercel会提供一个生产环境URL

### 环境变量说明

#### 必需变量
- `NEXTAUTH_SECRET`: 用于加密NextAuth会话的密钥
- `NEXTAUTH_URL`: 您的应用URL（生产环境）

#### 可选变量
- `DATABASE_URL`: 数据库连接字符串（如果使用数据库）
- `GITHUB_ID`/`GITHUB_SECRET`: GitHub OAuth凭据
- `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`: Google OAuth凭据

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问应用
# 打开浏览器访问 http://localhost:3000
```

### 生产构建

```bash
# 构建生产版本
npm run build

# 本地测试生产构建
npm start
```

## 项目结构

```
timekeeperforzi/
├── src/
│   ├── app/                    # Next.js App Router页面
│   │   ├── page.tsx           # 首页
│   │   ├── layout.tsx         # 根布局
│   │   ├── create/            # 3D模型创作页面
│   │   ├── dashboard/         # 用户仪表板
│   │   ├── community/         # 社区页面
│   │   └── about/            # 关于页面
│   ├── components/
│   │   ├── ui/               # shadcn/ui组件
│   │   ├── navigation/        # 导航组件
│   │   ├── providers/         # 上下文提供者
│   │   └── pmx-model-processor.tsx  # PMX模型处理器
│   └── lib/                # 工具函数
├── public/                   # 静态资源
├── prisma/                  # Prisma配置
├── vercel.json              # Vercel部署配置
└── package.json             # 项目依赖
```

## 常见问题

### 构建失败
- 确保所有依赖都已安装：`npm install`
- 检查Node.js版本（建议18+）
- 清理缓存：删除`.next`文件夹

### 环境变量问题
- 确保在Vercel项目设置中正确配置所有必需的环境变量
- `NEXTAUTH_SECRET`应该是一个随机字符串，至少32个字符

### PMX模型上传问题
- 确保PMX文件格式正确
- 检查文件大小限制（建议<50MB）
- 验证模型是否包含有效的骨骼和材质数据

## 性能优化

- 使用Next.js 16的Turbopack进行快速构建
- 静态页面生成提高加载速度
- 优化的CSS变量减少重绘
- 懒加载组件提高初始加载性能

## 浏览器支持

- Chrome/Edge: 完全支持
- Firefox: 完全支持
- Safari: 完全支持
- 移动浏览器: 基本支持（性能可能较低）

## 许可证

本项目使用MIT许可证。

## 联系方式

如有问题或建议，请通过以下方式联系：
- GitHub Issues: [项目仓库地址]/issues
- 邮箱: [您的联系邮箱]

---

**注意**: 首次部署前，请确保在Vercel中正确配置所有必需的环境变量。