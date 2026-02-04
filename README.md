# SDK 文档网站

专业的 Android 和 Linux SDK 开发文档网站，按芯片型号组织，基于 React + Vite 构建。

## ✨ 特性

- 📱 **Android SDK** - T507 / RK3588 芯片完整文档
- 🐧 **Linux SDK** - T507 / RK3588 嵌入式系统文档
- 🤖 **AI 智能助手** - 基于扣子API的智能问答机器人
- 💬 **多轮对话** - 支持上下文连续对话
- 📝 **Markdown 支持** - 使用 Markdown 编写文档
- 📄 **文件系统支持** - 支持直接上传/编辑 .md 文件（无需修改代码）
- 🎨 **代码高亮** - 支持多种编程语言语法高亮
- 🌓 **深色模式** - 支持深色/浅色主题切换
- 📱 **响应式设计** - 完美适配桌面和移动端
- 🔍 **三级导航** - 平台 → 芯片 → 文档类型
- 📄 **PDF 支持** - 支持 PDF 文件下载和预览
- 🚀 **一键部署** - 可直接部署到 Vercel

## 📂 文档结构

```
SDK 文档
├── SDK 总览
├── Android SDK
│   ├── T507
│   │   ├── 编译说明
│   │   ├── SDK下载链接
│   │   └── 注意事项
│   └── RK3588
│       ├── 编译说明
│       ├── SDK下载链接
│       └── 注意事项
├── Linux SDK
│   ├── T507
│   │   ├── 编译说明
│   │   ├── SDK下载链接
│   │   └── 注意事项
│   └── RK3588
│       ├── 编译说明
│       ├── SDK下载链接
│       └── 注意事项
└── Release Notes
```

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

浏览器会自动打开 `http://localhost:5173`

## 🤖 AI 聊天机器人

网站集成了基于扣子(Coze)的AI智能问答机器人：

### 功能特点

- ✅ **智能问答** - 基于知识库回答SDK相关问题
- ✅ **多轮对话** - 支持上下文连续对话
- ✅ **实时响应** - 快速获取答案
- ✅ **全局可用** - 在任何页面都可以使用

### 配置说明

API Key已配置在 `src/lib/coze-api.ts`。如需修改机器人配置，请查看：

📖 [聊天机器人配置指南](./CHATBOT_SETUP.md)

### 使用方法

1. 点击右下角的聊天机器人按钮
2. 输入关于SDK的问题
3. AI会基于知识库给出答案

**示例问题**：
- "T507的编译环境需要什么配置？"
- "RK3588和T507有什么区别？"
- "如何解决编译内存不足的问题？"

## 📝 更新文档（两种方式）

### ⭐ 方式一：使用 Markdown 文件（推荐）

**最简单！直接编辑 `.md` 文件，无需修改代码**

```bash
# 直接编辑对应的 Markdown 文件
vim public/docs/android/t507/build.md

# 保存后刷新页面即可看到更新
```

文件路径对应规则：
- URL: `/docs/android/t507/build`
- 文件: `public/docs/android/t507/build.md`

### 方式二：在 docs.ts 中维护

如果你习惯把所有内容放在一个文件中：

```typescript
// src/data/docs.ts
export const docContents: Record<string, DocContent> = {
  'android-t507-build': {
    title: 'T507 编译说明',
    content: `
# 在这里编写 Markdown 内容...
    `,
  },
};
```

### 📚 详细说明

查看 [HOW_TO_UPDATE_DOCS.md](./HOW_TO_UPDATE_DOCS.md) 了解详细的使用方法。

## 🆕 添加新芯片型号

只需两步：

### 1. 添加导航（编辑 `src/data/docs.ts`）

```typescript
{
  id: 'android-rk3399',
  title: 'RK3399',
  path: '/docs/android/rk3399',
  children: [
    { id: 'android-rk3399-build', title: '编译说明', path: '/docs/android/rk3399/build' },
    { id: 'android-rk3399-download', title: 'SDK下载链接', path: '/docs/android/rk3399/download' },
    { id: 'android-rk3399-notes', title: '注意事项', path: '/docs/android/rk3399/notes' },
  ],
}
```

### 2. 创建文档文件

```bash
mkdir -p public/docs/android/rk3399
touch public/docs/android/rk3399/build.md
touch public/docs/android/rk3399/download.md
touch public/docs/android/rk3399/notes.md
```

**完成！** 🎉

## 🖼️ 添加图片和 PDF

### 图片

1. 将图片放到 `public/images/` 目录
2. 在 Markdown 中使用：`![描述](/images/image.png)`

### PDF

1. 将 PDF 放到 `public/pdf/` 目录
2. 下载链接：`[下载](/pdf/guide.pdf)`
3. 页面嵌入：`<iframe src="/pdf/guide.pdf" width="100%" height="600px"></iframe>`

## 📦 部署到 Vercel

### 方式 1: GitHub + Vercel（推荐）

```bash
# 1. 创建 Git 仓库
git init
git add .
git commit -m "Initial commit: SDK Documentation"

# 2. 推送到 GitHub
git remote add origin https://github.com/你的用户名/sdk-docs.git
git branch -M main
git push -u origin main
```

然后：

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "New Project"
4. 选择你的仓库 `sdk-docs`
5. 点击 "Deploy"
6. 等待 2-3 分钟，完成！

**之后每次推送代码，Vercel 都会自动部署！**

```bash
# 修改文档后
git add .
git commit -m "Update T507 build guide"
git push

# Vercel 会自动开始部署
```

## 📁 项目结构

```
sdk-docs/
├── public/
│   ├── docs/                    # 📝 Markdown 文档（推荐方式）
│   │   ├── android/
│   │   │   ├── t507/
│   │   │   │   ├── build.md
│   │   │   │   ├── download.md
│   │   │   │   └── notes.md
│   │   │   └── rk3588/
│   │   └── linux/
│   ├── images/                  # 图片资源
│   └── pdf/                     # PDF 文档
├── src/
│   ├── components/
│   │   ├── ui/                  # Shadcn UI 组件
│   │   ├── DocLayout.tsx        # 文档布局
│   │   └── MarkdownContent.tsx  # Markdown 渲染
│   ├── data/
│   │   └── docs.ts              # 导航配置 + 可选的文档内容
│   ├── pages/
│   │   ├── Home.tsx             # 首页
│   │   └── DocPage.tsx          # 文档页
│   └── index.css                # 全局样式
├── HOW_TO_UPDATE_DOCS.md        # 详细使用指南 ⭐
├── QUICKSTART.md                # 快速开始
└── README.md                    # 本文件
```

**⭐ 重点文件**:
- `public/docs/` - 日常编辑 Markdown 文档
- `src/data/docs.ts` - 添加新芯片时编辑导航

## 🛠️ 技术栈

- **React** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Shadcn UI** - UI 组件库
- **React Markdown** - Markdown 渲染
- **Highlight.js** - 代码语法高亮
- **React Router** - 路由管理

## 💡 使用场景

### 日常更新文档

```bash
# 1. 编辑 Markdown 文件
vim public/docs/android/t507/build.md

# 2. 保存
# 完成！刷新页面即可看到更新
```

### 添加新芯片

```bash
# 1. 编辑导航配置
vim src/data/docs.ts

# 2. 创建 Markdown 文件
mkdir -p public/docs/android/rk3399
touch public/docs/android/rk3399/build.md
touch public/docs/android/rk3399/download.md
touch public/docs/android/rk3399/notes.md

# 3. 编辑文档内容
vim public/docs/android/rk3399/build.md

# 完成！
```

## ⚡ 优势

- ✅ **前端小白友好** - 只需编辑 Markdown 文件
- ✅ **无需重新编译** - 修改文件后刷新即可
- ✅ **团队协作容易** - 每个人编辑各自的 .md 文件
- ✅ **版本控制友好** - Git 可以清晰看到文档变更
- ✅ **向后兼容** - 仍支持在 docs.ts 中写内容

## 📚 文档

- [HOW_TO_UPDATE_DOCS.md](./HOW_TO_UPDATE_DOCS.md) - 详细更新指南
- [CHATBOT_SETUP.md](./CHATBOT_SETUP.md) - AI聊天机器人配置指南
- [QUICKSTART.md](./QUICKSTART.md) - 5分钟快速上手
- [DOCS_GUIDE.md](./DOCS_GUIDE.md) - 完整使用手册

## 🎯 总结

**你不再需要每次都修改 `docs.ts`！**

只需：
1. 添加新芯片时：修改 `docs.ts` 添加导航
2. 日常更新文档：直接编辑 `public/docs/` 下的 `.md` 文件

**就是这么简单！** 🚀

## 📄 许可证

MIT License

---

**开始使用**: 查看 [HOW_TO_UPDATE_DOCS.md](./HOW_TO_UPDATE_DOCS.md) 了解详细说明！
