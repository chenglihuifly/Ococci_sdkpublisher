# SDK 文档网站

专业的 Android 和 Linux SDK 开发文档网站，按芯片型号组织，基于 React + Vite 构建。

## ✨ 特性

- 📱 **Android SDK** - T507 / RK3588 芯片完整文档
- 🐧 **Linux SDK** - T507 / RK3588 嵌入式系统文档
- 📝 **Markdown 支持** - 使用 Markdown 编写文档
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

## 📝 编辑文档

### 编辑现有文档

打开 `src/data/docs.ts`，在 `docContents` 对象中找到对应的文档 ID，编辑 `content` 字段：

```typescript
export const docContents: Record<string, DocContent> = {
  'android-t507-build': {
    title: 'T507 编译说明',
    content: `
# Android T507 SDK 编译说明

在这里编写 Markdown 内容...
    `,
  },
};
```

### 添加新芯片型号

1. 在 `docNavigation` 中添加芯片导航项
2. 在 `docContents` 中添加三个文档：编译说明、SDK下载链接、注意事项

**详细说明请查看 [QUICKSTART.md](./QUICKSTART.md)**

## 🖼️ 添加图片和 PDF

### 图片

1. 将图片放到 `public/images/` 目录
2. 在 Markdown 中使用：`![描述](/images/image.png)`

### PDF

1. 将 PDF 放到 `public/pdf/` 目录
2. 下载链接：`[下载](/pdf/guide.pdf)`
3. 页面嵌入：`<iframe src="/pdf/guide.pdf" width="100%" height="600px"></iframe>`

## 📦 部署到 Vercel

### 方法 1: 通过 GitHub（推荐）

1. 将代码推送到 GitHub：

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/sdk-docs.git
git push -u origin main
```

2. 登录 [Vercel](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的 GitHub 仓库
5. Vercel 会自动检测配置：
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. 点击 "Deploy"

### 方法 2: 使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
vercel

# 部署到生产环境
vercel --prod
```

### 自动部署

连接 GitHub 后，每次推送代码都会自动触发部署：

```bash
git add .
git commit -m "Update docs"
git push
```

## 🎨 自定义

### 修改主题颜色

编辑 `src/index.css` 中的 CSS 变量：

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* 主色调 */
  --primary-foreground: 210 40% 98%;
}
```

### 修改网站标题

- 首页: 编辑 `src/pages/Home.tsx`
- 文档页: 编辑 `src/components/DocLayout.tsx`

### 修改首页内容

编辑 `src/pages/Home.tsx` 文件，修改 Hero 区域和功能卡片。

## 📁 项目结构

```
sdk-docs/
├── public/
│   ├── images/              # 图片资源
│   └── pdf/                 # PDF 文档
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn UI 组件
│   │   ├── DocLayout.tsx    # 文档布局
│   │   └── MarkdownContent.tsx  # Markdown 渲染
│   ├── data/
│   │   └── docs.ts          # 文档内容和导航配置 ⭐
│   ├── pages/
│   │   ├── Home.tsx         # 首页
│   │   └── DocPage.tsx      # 文档页
│   └── index.css            # 全局样式
├── DOCS_GUIDE.md            # 详细使用指南
└── README.md                # 本文件
```

**⭐ 主要编辑文件: `src/data/docs.ts`**

## 🛠️ 技术栈

- **React** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Shadcn UI** - UI 组件库
- **React Markdown** - Markdown 渲染
- **Highlight.js** - 代码语法高亮
- **React Router** - 路由管理

## 📚 文档

- [详细使用指南](./DOCS_GUIDE.md) - 如何编辑和维护文档
- [Markdown 语法](https://www.markdownguide.org/) - Markdown 基础
- [Vercel 文档](https://vercel.com/docs) - 部署指南

## 💡 提示

1. **编辑文档**: 只需修改 `src/data/docs.ts` 文件
2. **实时预览**: 开发模式下保存即可看到效果
3. **版本控制**: 使用 Git 管理文档变更
4. **自动部署**: 推送到 GitHub 后自动部署

## 🆘 常见问题

**Q: 如何添加新的文档页面？**  
A: 参考 [DOCS_GUIDE.md](./DOCS_GUIDE.md) 中的"添加新文档"章节

**Q: 图片不显示怎么办？**  
A: 确保图片在 `public/images/` 目录，路径使用 `/images/xxx.png`

**Q: 如何修改代码高亮主题？**  
A: 在 `src/components/MarkdownContent.tsx` 中修改 highlight.js 主题导入

**Q: 支持哪些编程语言的语法高亮？**  
A: 支持常见语言如 JavaScript, TypeScript, Java, Kotlin, Python, C, C++, Bash 等

## 📄 许可证

MIT License

---

**开始使用**: 查看 [DOCS_GUIDE.md](./DOCS_GUIDE.md) 了解详细的使用说明！
