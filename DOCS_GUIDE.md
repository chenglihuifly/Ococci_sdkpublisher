# SDK 文档网站使用指南

这是一个基于 React 的专业 SDK 文档网站，适合前端小白维护。

## 📁 项目结构

```
/workspace/thread/
├── src/
│   ├── pages/
│   │   ├── Home.tsx          # 首页
│   │   └── DocPage.tsx       # 文档页面
│   ├── components/
│   │   ├── DocLayout.tsx     # 文档布局（侧边栏+顶部导航）
│   │   └── MarkdownContent.tsx # Markdown 渲染器
│   ├── data/
│   │   └── docs.ts           # 📝 文档内容和导航配置（你主要编辑这个文件）
│   └── index.css             # 样式
├── public/
│   ├── images/               # 🖼️ 图片资源（你会上传图片到这里）
│   └── pdf/                  # 📄 PDF 文件（你会上传 PDF 到这里）
└── DOCS_GUIDE.md             # 本文档
```

## ✏️ 如何编辑文档内容

### 1. 编辑现有文档

打开 `src/data/docs.ts` 文件，找到 `docContents` 对象：

```typescript
export const docContents: Record<string, DocContent> = {
  'android-setup': {
    title: '环境搭建',
    content: `
# Android 环境搭建

这里写你的 Markdown 内容...

## 系统要求
- 要求 1
- 要求 2

\`\`\`bash
# 示例代码
npm install
\`\`\`
    `,
  },
  // 更多文档...
};
```

**直接编辑 `content` 字段中的 Markdown 内容即可！**

### 2. 添加新文档

#### 添加二级文档

**步骤 1: 在导航中添加新文档**

在 `docNavigation` 数组中添加新项：

```typescript
export const docNavigation: DocItem[] = [
  // 现有文档...
  {
    id: 'android',
    title: 'Android SDK',
    path: '/docs/android',
    children: [
      { id: 'android-setup', title: '环境搭建', path: '/docs/android/setup' },
      // 👇 添加新文档
      { id: 'android-testing', title: '测试指南', path: '/docs/android/testing' },
    ],
  },
];
```

**步骤 2: 添加文档内容**

在 `docContents` 对象中添加对应内容：

```typescript
export const docContents: Record<string, DocContent> = {
  // 现有文档...
  'android-testing': {
    title: '测试指南',
    content: `
# 测试指南

这里写测试相关的内容...
    `,
  },
};
```

#### 添加三级文档

网站支持最多三级目录结构。

**示例: 在 "编译说明" 下添加子文档**

```typescript
{
  id: 'android',
  title: 'Android SDK',
  children: [
    { 
      id: 'android-build', 
      title: '编译说明', 
      path: '/docs/android/build',
      children: [  // 👈 三级目录
        { id: 'android-build-gradle', title: 'Gradle 配置', path: '/docs/android/build/gradle' },
        { id: 'android-build-proguard', title: 'ProGuard 混淆', path: '/docs/android/build/proguard' },
      ],
    },
  ],
}
```

对应的文档内容：

```typescript
'android-build-gradle': {
  title: 'Gradle 配置',
  content: `
# Gradle 配置

三级文档的内容...
  `,
},
```

**注意 ID 命名规则**：
- 一级: `intro`, `release-notes`
- 二级: `android-setup`, `linux-build`
- 三级: `android-build-gradle`, `linux-drivers-usb`

规则: 用短横线 `-` 连接各级路径。

## 🖼️ 如何使用图片

### 1. 上传图片

将图片文件放到 `public/images/` 目录：

```
public/
└── images/
    ├── android-studio.png
    └── linux-terminal.png
```

### 2. 在文档中引用图片

在 Markdown 内容中使用：

```markdown
![Android Studio 截图](/images/android-studio.png)
```

## 📄 如何使用 PDF

### 1. 上传 PDF

将 PDF 文件放到 `public/pdf/` 目录：

```
public/
└── pdf/
    ├── android-guide.pdf
    └── linux-manual.pdf
```

### 2. 在文档中引用 PDF

**方式 1: 下载链接**

```markdown
[下载完整指南](/pdf/android-guide.pdf)
```

**方式 2: 页面内嵌入**

```markdown
<iframe src="/pdf/android-guide.pdf" width="100%" height="600px" title="完整指南"></iframe>
```

## 🎨 Markdown 语法支持

### 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

### 代码块

````markdown
```bash
npm install
npm start
```

```java
public class Example {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}
```
````

支持的语言: `bash`, `java`, `kotlin`, `javascript`, `typescript`, `python`, `c`, `cpp`, 等

### 列表

```markdown
- 无序列表项 1
- 无序列表项 2

1. 有序列表项 1
2. 有序列表项 2
```

### 链接

```markdown
[链接文字](https://example.com)
[内部文档链接](/docs/android/setup)
```

### 提示块

使用引用语法 + 关键词创建提示块：

```markdown
> **提示**  
> 这是一个提示信息

> **警告**  
> 这是一个警告信息

> **注意**  
> 这是一个注意事项

> **成功**  
> 操作成功提示
```

效果：

- 💡 蓝色提示框
- ⚠️ 黄色警告框
- 📝 灰色注意框
- ✅ 绿色成功框

### 表格

```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 内容1 | 内容2 | 内容3 |
| 内容4 | 内容5 | 内容6 |
```

## 🚀 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:5173`

### 3. 修改文档

编辑 `src/data/docs.ts`，保存后页面会自动刷新。

## 📦 构建和部署

### 构建生产版本

```bash
npm run build
```

构建结果在 `dist/` 目录。

### 部署到 Vercel

1. 将代码推送到 GitHub
2. 登录 [Vercel](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的 GitHub 仓库
5. 配置：
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. 点击 "Deploy"

之后每次推送到 GitHub，Vercel 都会自动部署。

## 🎯 常见任务

### 修改网站标题

编辑 `src/pages/Home.tsx` 和 `src/components/DocLayout.tsx` 中的标题文字。

### 修改主题颜色

编辑 `src/index.css` 中的 `--primary` 颜色值。

### 添加顶部导航链接

编辑 `src/components/DocLayout.tsx` 中的 `<nav>` 部分。

### 修改首页内容

编辑 `src/pages/Home.tsx` 文件。

## 💡 最佳实践

1. **保持 Markdown 简洁**: 只使用必要的格式
2. **图片优化**: 上传前压缩图片，保持文件大小合理
3. **代码示例**: 添加注释说明关键部分
4. **内部链接**: 多使用内部链接帮助用户导航
5. **定期备份**: 定期将代码推送到 GitHub

## 🆘 问题排查

### 文档不显示

检查 `src/data/docs.ts` 中：
1. `docNavigation` 中的 `id` 和 `path` 是否正确
2. `docContents` 中的键名是否与 `id` 匹配

### 图片不显示

1. 确认图片在 `public/images/` 目录
2. 确认路径以 `/images/` 开头（不是 `/public/images/`）

### 代码高亮不正确

在代码块中指定语言：

````markdown
```java
// Java 代码
```
````

## 📝 示例工作流

**场景: 添加 "性能优化" 文档到 Android SDK**

1. 打开 `src/data/docs.ts`

2. 在 `docNavigation` 中添加：
```typescript
{
  id: 'android',
  title: 'Android SDK',
  children: [
    // 现有文档...
    { id: 'android-performance', title: '性能优化', path: '/docs/android/performance' },
  ],
}
```

3. 在 `docContents` 中添加：
```typescript
'android-performance': {
  title: '性能优化',
  content: `
# 性能优化

## 内存优化
- 及时释放资源
- 避免内存泄漏

\`\`\`java
@Override
protected void onDestroy() {
    super.onDestroy();
    SDKManager.release();
}
\`\`\`
  `,
},
```

4. 保存文件，查看效果！

---

**需要帮助？** 查看现有文档的实现方式作为参考！
