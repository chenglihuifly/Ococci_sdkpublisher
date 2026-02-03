# 🚀 快速开始指南

## 第一步: 本地预览

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:5173`，你会看到：
- ✅ 专业的首页
- ✅ Android SDK 文档
- ✅ Linux SDK 文档
- ✅ Release Notes

## 第二步: 编辑文档

打开 `src/data/docs.ts` 文件，找到你要修改的文档。

**示例 - 修改 Android 环境搭建文档：**

```typescript
export const docContents: Record<string, DocContent> = {
  'android-setup': {
    title: '环境搭建',
    content: `
# Android 环境搭建

这里修改你的内容...

## 系统要求
- 修改系统要求

\`\`\`bash
# 修改代码示例
npm install
\`\`\`
    `,
  },
  // ... 其他文档
};
```

**保存后，页面会自动刷新！**

## 第三步: 添加图片

1. 将图片放到 `public/images/` 目录：
   ```
   public/images/my-screenshot.png
   ```

2. 在文档中引用：
   ```markdown
   ![截图说明](/images/my-screenshot.png)
   ```

## 第四步: 添加 PDF

1. 将 PDF 放到 `public/pdf/` 目录：
   ```
   public/pdf/complete-guide.pdf
   ```

2. 在文档中添加下载链接：
   ```markdown
   [下载完整指南](/pdf/complete-guide.pdf)
   ```

3. 或者嵌入页面：
   ```markdown
   <iframe src="/pdf/complete-guide.pdf" width="100%" height="600px"></iframe>
   ```

## 第五步: 添加新文档

### 添加二级文档

**场景: 添加 "调试技巧" 文档到 Android SDK**

### 1. 在导航中添加（`src/data/docs.ts`）

```typescript
export const docNavigation: DocItem[] = [
  {
    id: 'android',
    title: 'Android SDK',
    path: '/docs/android',
    children: [
      { id: 'android-setup', title: '环境搭建', path: '/docs/android/setup' },
      { id: 'android-integration', title: 'SDK 集成', path: '/docs/android/integration' },
      // 👇 添加这一行
      { id: 'android-debug', title: '调试技巧', path: '/docs/android/debug' },
    ],
  },
];
```

### 2. 添加文档内容（同一个文件）

```typescript
export const docContents: Record<string, DocContent> = {
  // ... 现有文档
  
  // 👇 添加这个对象
  'android-debug': {
    title: '调试技巧',
    content: `
# 调试技巧

## 使用 LogCat

\`\`\`bash
adb logcat
\`\`\`

## 断点调试

在 Android Studio 中设置断点...
    `,
  },
};
```

### 3. 保存并查看

保存文件后，左侧导航会自动显示 "调试技巧"，点击即可查看！

### 添加三级文档

**场景: 在 "编译说明" 下添加 "多渠道打包"**

#### 1. 添加三级导航项

```typescript
{
  id: 'android-build', 
  title: '编译说明', 
  path: '/docs/android/build',
  children: [
    { id: 'android-build-gradle', title: 'Gradle 配置', path: '/docs/android/build/gradle' },
    { id: 'android-build-proguard', title: 'ProGuard 混淆', path: '/docs/android/build/proguard' },
    // 👇 添加新的三级文档
    { id: 'android-build-flavors', title: '多渠道打包', path: '/docs/android/build/flavors' },
  ],
},
```

#### 2. 添加三级文档内容

```typescript
'android-build-flavors': {
  title: '多渠道打包',
  content: `
# 多渠道打包

## ProductFlavors 配置

\\\`\\\`\\\`gradle
android {
    flavorDimensions "version"
    productFlavors {
        free {
            dimension "version"
            applicationIdSuffix ".free"
        }
        paid {
            dimension "version"
            applicationIdSuffix ".paid"
        }
    }
}
\\\`\\\`\\\`
  `,
},
```

#### 3. 查看效果

现在你会看到：
- Android SDK (一级)
  - 编译说明 (二级，可展开)
    - Gradle 配置 (三级)
    - ProGuard 混淆 (三级)
    - 多渠道打包 (三级) ← 新添加的！

## 第六步: 部署到 Vercel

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
git commit -m "Update Android setup guide"
git push

# Vercel 会自动开始部署
```

### 方式 2: Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

## 📝 常用 Markdown 语法

### 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

### 列表

```markdown
- 无序列表
- 无序列表

1. 有序列表
2. 有序列表
```

### 代码

````markdown
行内代码: `npm install`

代码块:
```bash
npm run dev
```

```java
public class Example {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}
```
````

### 链接和图片

```markdown
[链接文字](https://example.com)
[内部链接](/docs/android/setup)
![图片](/images/screenshot.png)
```

### 提示框

```markdown
> **提示**  
> 这是一个蓝色提示框

> **警告**  
> 这是一个黄色警告框

> **注意**  
> 这是一个灰色注意框

> **成功**  
> 这是一个绿色成功框
```

### 表格

```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 数据 | 数据 | 数据 |
```

## 🎯 实用技巧

### 1. 实时预览

开发模式下，修改 `src/data/docs.ts` 并保存，页面会立即刷新显示最新内容。

### 2. 查看现有示例

不知道如何写？查看 `src/data/docs.ts` 中现有的文档内容作为参考！

### 3. 复制粘贴

可以直接从现有文档复制内容，然后修改。

### 4. 测试链接

添加内部链接后，点击确保能正确跳转。

### 5. 图片优化

上传前压缩图片，推荐使用：
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)

## ⚡ 常见问题

**Q: 文档不显示？**

检查 `docNavigation` 中的 `id` 是否与 `docContents` 中的键名匹配：

```typescript
// 导航中的 id
{ id: 'android-setup', ... }

// 内容中的键名（必须一致）
'android-setup': { ... }
```

**Q: 图片不显示？**

1. 确认图片在 `public/images/` 目录
2. 路径使用 `/images/xxx.png`（不是 `/public/images/`）

**Q: 代码没有高亮？**

在代码块中指定语言：

````markdown
```java
// Java 代码会高亮
```
````

## 🎉 你已经准备好了！

现在你可以：

1. ✅ 编辑现有文档
2. ✅ 添加新文档
3. ✅ 上传图片和 PDF
4. ✅ 部署到 Vercel

**需要更多帮助？** 查看 [DOCS_GUIDE.md](./DOCS_GUIDE.md) 获取详细说明！

---

**开始编辑**: 打开 `src/data/docs.ts` 开始你的第一次修改！
