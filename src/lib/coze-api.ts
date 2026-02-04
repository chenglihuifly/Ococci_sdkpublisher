// 扣子 API 客户端
// 使用 v3 API: https://www.coze.cn/open/docs/developer_guides
const COZE_API_KEY = 'pat_93Ce9DlcmVoz5dmay5xb8XrQ7M8exESQR3rwYLijAZDBxOnRcUjNz7o8QqcXQWoD';
const COZE_API_BASE = 'https://api.coze.cn/v3';
const COZE_BOT_ID = '7508593435470151743'; // 统一使用同一个 bot_id

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

// v3 API 响应格式
export interface CozeResponse {
  code: number;
  msg: string;
  data?: {
    conversation_id: string;
    id: string;
    content: string;
    role: string;
    type: string;
    status?: 'in_progress' | 'completed' | 'failed';
  };
}

// v3 API 聊天响应（发送消息后返回）
interface CozeChatResponse {
  code: number;
  msg: string;
  data: {
    id: string;
    conversation_id: string;
    bot_id: string;
    created_at: number;
    status: 'in_progress' | 'completed' | 'failed';
    last_error: { code: number; msg: string };
  };
}

// v3 API 消息列表响应
interface CozeMessageListResponse {
  code: number;
  msg: string;
  data?: {
    messages: Array<{
      id: string;
      content: string;
      role: string;
      type: string;
      created_at: number;
    }>;
  };
}

// v3 API retrieve 响应（获取对话详情）
interface CozeRetrieveResponse {
  code: number;
  msg: string;
  data?: {
    id: string;
    conversation_id: string;
    status: 'in_progress' | 'completed' | 'failed';
    content: string;
    created_at: number;
  };
}

// v3 API 流式响应事件类型
interface CozeStreamEvent {
  event: 'conversation.message.delta' | 'conversation.message.completed' | 'conversation.chat.completed' | 'error';
  data?: {
    content?: string;
    conversation_id?: string;
    id?: string;
    role?: string;
    type?: string;
  };
  code?: number;
  msg?: string;
}

/**
 * 发送消息到扣子AI (v3 API) - 使用流式 API
 */
export async function sendMessageToCoze(
  message: string,
  conversationId?: string
): Promise<{ content: string; conversationId: string }> {
  try {
    const url = `${COZE_API_BASE}/chat`;
    const userId = 'sdk-docs-user-' + Date.now();

    const requestBody = {
      bot_id: COZE_BOT_ID,
      user_id: userId,
      stream: true,
      additional_messages: [
        {
          content: message,
          content_type: 'text',
          role: 'user',
          type: 'question'
        }
      ],
      parameters: {},
      conversation_id: conversationId,
    };

    console.log('[Coze API] Request:', { url, body: requestBody });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Coze API] Error:', errorText);
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('Response body is null');
    }

    let buffer = '';
    let fullContent = '';
    let resultConversationId = conversationId || '';

    console.log('[Coze API] Reading stream...');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;

        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') continue;

        try {
          const json = JSON.parse(data);
          console.log('[Coze API] Stream event:', json);

          // 处理不同的流式事件
          // 扣子 v3 API 的流式响应格式：事件没有 event 字段，而是直接包含数据
          // 检查是否有 content 字段（可能是嵌套的 JSON）
          if (json.content) {
            // content 可能是 JSON 字符串，需要解析
            if (typeof json.content === 'string') {
              try {
                const contentData = JSON.parse(json.content);
                // 如果是 answer 类型的消息，提取内容
                if (contentData.msg_type === 'answer' && contentData.data?.content) {
                  fullContent += contentData.data.content;
                  console.log('[Coze API] Got content chunk:', contentData.data.content);
                }
              } catch {
                // 如果不是 JSON，直接添加内容
                if (json.type === 'answer') {
                  fullContent += json.content;
                  console.log('[Coze API] Got text content:', json.content);
                }
              }
            }
          }

          // 获取 conversation_id
          if (json.conversation_id) {
            resultConversationId = json.conversation_id;
          }

          // 检查是否完成
          if (json.status === 'completed' || json.status === 'failed') {
            console.log('[Coze API] Chat ended, status:', json.status);
            if (fullContent) {
              return {
                content: fullContent,
                conversationId: resultConversationId,
              };
            }
            if (json.status === 'failed') {
              throw new Error(json.last_error?.msg || 'Bot processing failed');
            }
          }
        } catch (e) {
          console.warn('[Coze API] Parse error:', e, 'Data:', data);
        }
      }
    }

    // 如果流结束但还没有返回，尝试返回已收集的内容
    if (fullContent) {
      console.log('[Coze API] Stream ended, returning content:', fullContent);
      return {
        content: fullContent,
        conversationId: resultConversationId,
      };
    }

    throw new Error('No content received from bot');
  } catch (error) {
    console.error('[Coze API Error]:', error);
    throw error;
  }
}

/**
 * 流式发送消息到扣子AI（支持打字机效果）- v3 API
 */
export async function* sendMessageStreamToCoze(
  message: string,
  conversationId?: string
): AsyncGenerator<{ content: string; conversationId?: string }> {
  try {
    const url = `${COZE_API_BASE}/chat`;

    const requestBody = {
      bot_id: COZE_BOT_ID,
      user_id: 'sdk-docs-user',
      query: message,
      stream: true,
      conversation_id: conversationId,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('Response body is null');
    }

    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');

      // 保留最后一个不完整的行
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;

        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') continue;

        try {
          const json: CozeStreamEvent = JSON.parse(data);

          // 处理增量消息事件
          if (json.event === 'conversation.message.delta' && json.data?.content) {
            yield {
              content: json.data.content,
              conversationId: json.data.conversation_id,
            };
          }

          // 处理消息完成事件（获取完整 conversation_id）
          if (json.event === 'conversation.message.completed' && json.data?.conversation_id) {
            yield {
              content: '',
              conversationId: json.data.conversation_id,
            };
          }

          // 处理错误
          if (json.event === 'error') {
            throw new Error(json.msg || 'Stream error occurred');
          }
        } catch (e) {
          console.warn('[Coze Stream] Parse error:', e, 'Data:', data);
        }
      }
    }
  } catch (error) {
    console.error('[Coze Stream Error]:', error);
    throw error;
  }
}
