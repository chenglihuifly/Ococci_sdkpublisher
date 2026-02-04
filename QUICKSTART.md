# 🚀 快速开始指南

## 🎉 新功能：AI 聊天机器人

现在你可以直接在网站上与AI助手对话，询问SDK相关问题！

- 💬 点击右下角的聊天按钮
- 🤖 输入关于T507、RK3588的问题
- ⚡ 获得基于知识库的即时回答
- 🔄 支持多轮连续对话

查看详细配置：[CHATBOT_SETUP.md](./CHATBOT_SETUP.md)

---

## 文档结构说明

本 SDK 文档按 **芯片型号** 组织：

```
SDK 文档
├── Android SDK
│   ├── T507
│   │   ├── 编译说明
│   │   ├── SDK下载链接
│   │   └── 注意事项
│   └── RK3588
│       ├── 编译说明
│       ├── SDK下载链接
│       └── 注意事项
└── Linux SDK
    ├── T507
    │   ├── 编译说明
    │   ├── SDK下载链接
    │   └── 注意事项
    └── RK3588
        ├── 编译说明
        ├── SDK下载链接
        └── 注意事项
```

## 第一步: 本地预览

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:5173`，你会看到：
- ✅ 专业的首页
- ✅ Android SDK（T507、RK3588）文档
- ✅ Linux SDK（T507、RK3588）文档
- ✅ Release Notes

## 第二步: 编辑文档

打开 `src/data/docs.ts` 文件，找到你要修改的文档。

**示例 - 修改 Android T507 编译说明：**

```typescript
export const docContents: Record<string, DocContent> = {
  'android-t507-build': {
    title: 'T507 编译说明',
    content: `
# Android T507 SDK 编译说明

这里修改你的内容...

## 环境要求
- 修改环境要求

\`\`\`bash
# 修改代码示例
make -j$(nproc)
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
   public/images/t507-board.png
   ```

2. 在文档中引用：
   ```markdown
   ![T507 开发板](/images/t507-board.png)
   ```

## 第四步: 添加 PDF

1. 将 PDF 放到 `public/pdf/` 目录：
   ```
   public/pdf/t507-hardware-manual.pdf
   ```

2. 在文档中添加下载链接：
   ```markdown
   [T507 硬件手册 (PDF)](/pdf/t507-hardware-manual.pdf)
   ```

3. 或者嵌入页面：
   ```markdown
   <iframe src="/pdf/t507-hardware-manual.pdf" width="100%" height="600px"></iframe>
   ```

## 第五步: 添加新芯片型号

**场景: 添加 RK3399 芯片支持**

### 1. 在导航中添加（`src/data/docs.ts`）

```typescript
export const docNavigation: DocItem[] = [
  {
    id: 'android',
    title: 'Android SDK',
    children: [
      // 现有的 T507、RK3588...
      // 👇 添加新芯片
      {
        id: 'android-rk3399',
        title: 'RK3399',
        path: '/docs/android/rk3399',
        children: [
          { id: 'android-rk3399-build', title: '编译说明', path: '/docs/android/rk3399/build' },
          { id: 'android-rk3399-download', title: 'SDK下载链接', path: '/docs/android/rk3399/download' },
          { id: 'android-rk3399-notes', title: '注意事项', path: '/docs/android/rk3399/notes' },
        ],
      },
    ],
  },
];
```

### 2. 添加文档内容（同一个文件）

```typescript
export const docContents: Record<string, DocContent> = {
  // ... 现有文档
  
  // 👇 添加 RK3399 的三个文档
  'android-rk3399-build': {
    title: 'RK3399 编译说明',
    content: `
# Android RK3399 SDK 编译说明

## 环境要求
...
    `,
  },
  
  'android-rk3399-download': {
    title: 'RK3399 SDK下载链接',
    content: `
# Android RK3399 SDK 下载
...
    `,
  },
  
  'android-rk3399-notes': {
    title: 'RK3399 注意事项',
    content: `
# Android RK3399 注意事项
...
    `,
  },
};
```

### 3. 查看效果

现在你会看到：
- Android SDK (一级)
  - T507 (二级，可展开)
    - 编译说明 (三级)
    - SDK下载链接 (三级)
    - 注意事项 (三级)
  - RK3588 (二级)
  - **RK3399** (二级) ← 新添加的！
    - 编译说明 (三级)
    - SDK下载链接 (三级)
    - 注意事项 (三级)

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
git commit -m "Update T507 build guide"
git push

# Vercel 会自动开始部署
```

## 📝 文档 ID 命名规则

为了系统能正确识别文档，请遵循以下命名规则：

| 层级 | 格式 | 示例 |
|------|------|------|
| 一级 | `id` | `intro`, `release-notes` |
| 二级 | `平台-芯片` | `android-t507`, `linux-rk3588` |
| 三级 | `平台-芯片-页面` | `android-t507-build`, `linux-rk3588-download` |

**路径对应关系：**

- `/docs/android/t507/build` → `android-t507-build`
- `/docs/linux/rk3588/notes` → `linux-rk3588-notes`

## 📚 常用 Markdown 语法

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
行内代码: `make -j8`

代码块:
```bash
cd kernel
make defconfig
```

```c
#include <stdio.h>
int main() {
    printf("Hello SDK\n");
    return 0;
}
```
````

### 链接和图片

```markdown
[链接文字](https://example.com)
[内部链接](/docs/android/t507/build)
![图片](/images/board.jpg)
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
| CPU | RAM | 磁盘 |
|-----|-----|------|
| 8核 | 16GB | 200GB |
| 16核 | 32GB | 300GB |
```

## 🎯 实用技巧

### 1. 实时预览

开发模式下，修改 `src/data/docs.ts` 并保存，页面会立即刷新显示最新内容。

### 2. 查看现有示例

不知道如何写？查看 `src/data/docs.ts` 中 T507 和 RK3588 的文档内容作为参考！

### 3. 复制粘贴

可以直接复制 T507 的文档，改成新芯片的内容。

### 4. 测试链接

添加内部链接后，点击确保能正确跳转。

## ⚡ 常见问题

**Q: 文档不显示？**

检查 `docNavigation` 中的 `id` 是否与 `docContents` 中的键名匹配：

```typescript
// 导航中的 id
{ id: 'android-t507-build', ... }

// 内容中的键名（必须一致）
'android-t507-build': { ... }
```

**Q: 图片不显示？**

1. 确认图片在 `public/images/` 目录
2. 路径使用 `/images/xxx.png`（不是 `/public/images/`）

**Q: 代码没有高亮？**

在代码块中指定语言：

````markdown
```bash
# Bash 代码会高亮
```
````

## 🎉 你已经准备好了！

现在你可以：

1. ✅ 编辑现有文档
2. ✅ 添加新芯片型号
3. ✅ 上传图片和 PDF
4. ✅ 部署到 Vercel

**需要更多帮助？** 查看 [DOCS_GUIDE.md](./DOCS_GUIDE.md) 获取详细说明！

---

**开始编辑**: 打开 `src/data/docs.ts` 开始你的第一次修改！
