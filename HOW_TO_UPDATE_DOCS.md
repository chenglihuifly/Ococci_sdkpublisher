# 📝 如何更新文档

## 🎉 好消息：两种方式任选！

你可以选择以下任一方式更新文档：

### ⭐ 方式一：直接编辑 Markdown 文件（推荐）

**最简单！** 直接上传/编辑 `.md` 文件，无需修改代码。

### 方式二：在 docs.ts 中维护

如果你习惯把所有内容放在一个文件中，也可以继续使用 `docs.ts`。

---

## 📁 方式一：使用 Markdown 文件（推荐）

### 文件结构

将 Markdown 文件放在 `public/docs/` 目录：

```
public/docs/
├── android/
│   ├── t507/
│   │   ├── build.md        # 编译说明
│   │   ├── download.md     # SDK下载链接
│   │   └── notes.md        # 注意事项
│   └── rk3588/
│       ├── build.md
│       ├── download.md
│       └── notes.md
└── linux/
    ├── t507/
    │   ├── build.md
    │   ├── download.md
    │   └── notes.md
    └── rk3588/
        ├── build.md
        ├── download.md
        └── notes.md
```

### 路径对应规则

| URL 路径 | Markdown 文件路径 |
|----------|-------------------|
| `/docs/android/t507/build` | `public/docs/android/t507/build.md` |
| `/docs/android/t507/download` | `public/docs/android/t507/download.md` |
| `/docs/linux/rk3588/notes` | `public/docs/linux/rk3588/notes.md` |

### 使用步骤

#### 1. 创建/编辑 Markdown 文件

直接在 `public/docs/` 对应目录创建或编辑 `.md` 文件：

```bash
# 例如编辑 Android T507 编译说明
vim public/docs/android/t507/build.md
```

```markdown
# Android T507 SDK 编译说明

## 环境要求

- Ubuntu 20.04 LTS
- 16GB RAM

## 编译步骤

\`\`\`bash
make -j$(nproc)
\`\`\`

完成！
```

#### 2. 保存即可

**就这么简单！** 刷新页面即可看到更新。

#### 3. 添加新芯片

**只需在 `src/data/docs.ts` 添加导航结构**：

```typescript
// 在 docNavigation 添加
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

然后创建三个 Markdown 文件：

```bash
public/docs/android/rk3399/build.md
public/docs/android/rk3399/download.md
public/docs/android/rk3399/notes.md
```

**完成！** 🎉

---

## 📄 方式二：在 docs.ts 中维护

如果你更喜欢把所有内容放在一个文件中，可以直接编辑 `src/data/docs.ts`：

```typescript
export const docContents: Record<string, DocContent> = {
  'android-t507-build': {
    title: 'T507 编译说明',
    content: `
# Android T507 SDK 编译说明

在这里写 Markdown 内容...
    `,
  },
};
```

---

## 🔄 优先级说明

系统会按以下顺序查找文档：

1. **先查找** `public/docs/xxx.md` 文件
2. **如果不存在**，再从 `docs.ts` 读取

这意味着：
- ✅ 你可以混合使用两种方式
- ✅ Markdown 文件优先级更高
- ✅ 向后兼容旧的 docs.ts 配置

---

## 📋 完整工作流示例

### 场景：更新 T507 编译说明

#### 使用 Markdown 文件：

```bash
# 1. 直接编辑文件
vim public/docs/android/t507/build.md

# 2. 保存
# 完成！
```

#### 使用 docs.ts：

```bash
# 1. 编辑 docs.ts
vim src/data/docs.ts

# 2. 找到 'android-t507-build'
# 3. 修改 content 字段
# 4. 保存
# 完成！
```

---

## 🆕 添加新芯片完整步骤

### 示例：添加 RK3399 支持

#### 第 1 步：添加导航（必须）

编辑 `src/data/docs.ts`：

```typescript
export const docNavigation: DocItem[] = [
  {
    id: 'android',
    title: 'Android SDK',
    children: [
      // ... 现有的 T507、RK3588
      
      // 👇 添加 RK3399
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

#### 第 2 步：创建文档（选一种方式）

**方式 A：使用 Markdown 文件（推荐）**

```bash
mkdir -p public/docs/android/rk3399

# 创建三个文件
touch public/docs/android/rk3399/build.md
touch public/docs/android/rk3399/download.md
touch public/docs/android/rk3399/notes.md

# 编辑内容
vim public/docs/android/rk3399/build.md
```

**方式 B：在 docs.ts 中添加**

```typescript
export const docContents: Record<string, DocContent> = {
  // ... 现有内容
  
  'android-rk3399-build': {
    title: 'RK3399 编译说明',
    content: `...`,
  },
  'android-rk3399-download': {
    title: 'RK3399 SDK下载链接',
    content: `...`,
  },
  'android-rk3399-notes': {
    title: 'RK3399 注意事项',
    content: `...`,
  },
};
```

#### 第 3 步：测试

访问 `http://localhost:5173/docs/android/rk3399/build` 查看效果。

---

## 💡 推荐工作流

**日常更新文档**：
- ✅ 使用方式一（Markdown 文件）
- ✅ 直接编辑 `.md` 文件
- ✅ 可以用任何 Markdown 编辑器
- ✅ 可以用 Git 管理版本

**添加新芯片**：
- ✅ 修改 `docs.ts` 添加导航
- ✅ 创建对应的 `.md` 文件
- ✅ 只需操作一次

**优点**：
- 📝 文档和代码分离
- 🚀 更新快速（不需要重新编译）
- 👥 非技术人员也能更新
- 🔄 易于版本控制

---

## 🎯 总结

| 操作 | Markdown 文件 | docs.ts |
|------|---------------|---------|
| 日常更新 | ⭐ 推荐 | 可用 |
| 添加导航 | ❌ | ✅ 必须 |
| 学习成本 | 低 | 中 |
| 更新速度 | 快 | 中 |
| 版本控制 | 容易 | 一般 |

**最佳实践**：
- 🎯 **导航**：在 `docs.ts` 中配置
- 📝 **内容**：用 Markdown 文件维护

这样你就可以：
- ✅ 轻松更新文档（编辑 .md 文件）
- ✅ 无需每次都改 docs.ts
- ✅ 团队协作更方便
