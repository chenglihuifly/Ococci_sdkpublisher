# AI 聊天机器人配置指南

## 功能说明

已为你的SDK文档网站添加了AI智能对话机器人，具备以下功能：

✅ **多轮对话** - 支持上下文连续对话  
✅ **知识库问答** - 只回答SDK文档相关问题  
✅ **实时响应** - 快速获取答案  
✅ **美观UI** - 悬浮式聊天窗口，不影响文档阅读  
✅ **全局可用** - 在任何页面都可以使用

## 配置说明

### 1. API 配置

API Key 和机器人ID已配置在 `src/lib/coze-api.ts` 文件中：

```typescript
const COZE_API_KEY = 'pat_hJvlpPpknYvkndwNjQMQmIprQgZzurjoreThDtUwwS4eDwkeBvYu2bmiwecVhu0y';
const BOT_ID = '7445246784426147881'; // 需要替换成你的扣子机器人ID
```

### 2. 获取扣子机器人ID

1. 登录 [扣子平台](https://www.coze.cn/)
2. 进入你的机器人
3. 在机器人设置中找到 Bot ID
4. 复制Bot ID到上述配置中

### 3. 配置知识库

在扣子平台配置你的知识库：

1. **上传文档**：将所有SDK文档、FAQ上传到扣子知识库
2. **设置限制**：配置机器人只回答知识库范围内的问题
3. **优化提示词**：设置类似以下的提示词：

```
你是一个SDK文档助手，专门回答关于T507、RK3588芯片和SDK相关的技术问题。

要求：
1. 只回答知识库中存在的信息
2. 如果问题超出知识库范围，礼貌地告知用户
3. 使用专业、简洁的语言
4. 提供准确的技术细节和代码示例
5. 必要时引导用户查看具体文档页面
```

## 使用方法

### 用户角度

1. **打开聊天**：点击右下角的悬浮按钮
2. **输入问题**：在输入框中输入关于SDK的问题
3. **查看回答**：AI会基于知识库给出答案
4. **继续对话**：支持多轮对话，可以追问细节

### 示例对话

**用户**: T507的编译环境需要什么配置？  
**AI**: 根据文档，T507 Android SDK编译环境需要...

**用户**: 如果内存不足怎么办？  
**AI**: 如果遇到内存不足，您可以...

## 技术实现

### 文件结构

```
src/
├── lib/
│   └── coze-api.ts          # 扣子API客户端
├── components/
│   └── ChatBot.tsx          # 聊天机器人组件
├── pages/
│   ├── Home.tsx             # 首页（包含聊天机器人）
│   └── DocPage.tsx          # 文档页（通过DocLayout包含）
└── components/
    └── DocLayout.tsx        # 文档布局（包含聊天机器人）
```

### API 接口

使用扣子提供的标准API：

```typescript
POST https://api.coze.cn/v1/chat
Headers:
  Authorization: Bearer {API_KEY}
  Content-Type: application/json
Body:
  {
    "bot_id": "机器人ID",
    "user_id": "用户标识",
    "query": "用户问题",
    "conversation_id": "会话ID（可选）",
    "stream": false
  }
```

### 多轮对话实现

通过 `conversation_id` 保持对话上下文：

```typescript
const [conversationId, setConversationId] = useState<string>();

// 发送消息时携带会话ID
const response = await sendMessageToCoze(message, conversationId);

// 保存返回的会话ID用于下次对话
setConversationId(response.conversationId);
```

## 自定义配置

### 修改机器人样式

编辑 `src/components/ChatBot.tsx`：

```typescript
// 修改悬浮按钮位置
className="fixed bottom-6 right-6 ..."

// 修改聊天窗口大小
className="... w-[400px] h-[600px] ..."

// 修改颜色主题
className="bg-primary text-primary-foreground ..."
```

### 修改欢迎消息

```typescript
const [messages, setMessages] = useState<ChatMessage[]>([
  {
    role: 'assistant',
    content: '你好！我是SDK文档助手...',  // 修改这里
    timestamp: Date.now(),
  },
]);
```

### 修改提示文本

```typescript
placeholder="输入您的问题..."  // 输入框提示
<p className="text-xs">我只能回答SDK文档相关的问题</p>  // 底部提示
```

## 常见问题

### Q: 机器人没有响应？

A: 检查：
1. API Key是否正确
2. Bot ID是否正确
3. 网络连接是否正常
4. 浏览器控制台是否有错误信息

### Q: 如何查看调试信息？

A: 打开浏览器开发者工具（F12），查看Console标签页，API错误会显示在那里。

### Q: 机器人回答的内容不准确？

A: 这是知识库配置问题，需要：
1. 在扣子平台完善知识库内容
2. 优化机器人的提示词
3. 添加更多FAQ和示例

### Q: 如何限制机器人只回答特定问题？

A: 在扣子平台的机器人设置中：
1. 设置严格的提示词约束
2. 配置知识库检索策略
3. 启用"仅使用知识库"选项

### Q: 如何支持流式响应（打字机效果）？

A: 代码中已包含流式API方法 `sendMessageStreamToCoze`，如需启用：

```typescript
// 在 ChatBot.tsx 中替换 sendMessageToCoze 为流式版本
import { sendMessageStreamToCoze } from '@/lib/coze-api';

// 实现流式显示逻辑
for await (const chunk of sendMessageStreamToCoze(message, conversationId)) {
  // 逐步更新消息内容
}
```

## 测试清单

部署前请测试：

- [ ] 聊天按钮可以正常显示和点击
- [ ] 聊天窗口可以打开和关闭
- [ ] 可以发送消息并收到回复
- [ ] 多轮对话上下文正确
- [ ] 移动端显示正常
- [ ] 深色模式下显示正常
- [ ] 超出知识库范围的问题被正确拒绝

## 部署说明

代码已经集成，无需额外配置：

```bash
# 本地测试
npm run dev

# 构建
npm run build

# 部署到Vercel
git push origin main  # Vercel会自动部署
```

## 优化建议

1. **知识库优化**：定期更新文档内容到扣子知识库
2. **分析对话**：查看用户常问的问题，完善文档
3. **性能监控**：记录API调用次数和响应时间
4. **用户反馈**：添加"有用/无用"反馈按钮

## 技术支持

如有问题：
1. 查看扣子平台文档
2. 检查浏览器控制台错误
3. 确认API配置正确

---

**现在就可以使用AI聊天机器人了！** 🎉
