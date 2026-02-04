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

/**
 * 流式发送消息到扣子AI（支持打字机效果）- v3 API
 */
export async function* sendMessageStreamToCoze(
  message: string,
  conversationId?: string
): AsyncGenerator<{ content: string; conversationId?: string }> {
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

    console.log('[Coze Stream] Request:', { url, body: requestBody });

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
      console.error('[Coze Stream] Error:', errorText);
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('Response body is null');
    }

    let buffer = '';
    let resultConversationId = conversationId || '';

    console.log('[Coze Stream] Reading stream...');

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        console.log('[Coze Stream] Stream ended');
        break;
      }

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;

        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') {
          console.log('[Coze Stream] Received [DONE]');
          continue;
        }

        try {
          const json = JSON.parse(data);
          console.log('[Coze Stream] Event:', json);

          // 处理 conversation_id
          if (json.conversation_id) {
            resultConversationId = json.conversationId;
          }

          // 处理 content 字段（可能是嵌套的 JSON 字符串）
          if (json.content) {
            if (typeof json.content === 'string') {
              try {
                const contentData = JSON.parse(json.content);
                // 如果是 answer 类型的消息，提取内容
                if (contentData.msg_type === 'answer' && contentData.data?.content) {
                  console.log('[Coze Stream] Yielding content chunk:', contentData.data.content);
                  yield {
                    content: contentData.data.content,
                    conversationId: resultConversationId,
                  };
                }
              } catch {
                // 如果不是 JSON，直接使用
                if (json.type === 'answer') {
                  console.log('[Coze Stream] Yielding text content:', json.content);
                  yield {
                    content: json.content,
                    conversationId: resultConversationId,
                  };
                }
              }
            }
          }

          // 检查状态
          if (json.status === 'completed' || json.status === 'failed') {
            console.log('[Coze Stream] Chat ended, status:', json.status);
            if (json.status === 'failed') {
              throw new Error(json.last_error?.msg || 'Bot processing failed');
            }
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

/**
 * 发送消息到扣子AI (v3 API) - 非流式，等待完整回复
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

          // 处理 content 字段
          if (json.content) {
            if (typeof json.content === 'string') {
              try {
                const contentData = JSON.parse(json.content);
                if (contentData.msg_type === 'answer' && contentData.data?.content) {
                  fullContent += contentData.data.content;
                }
              } catch {
                if (json.type === 'answer') {
                  fullContent += json.content;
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
