// 扣子 API 客户端
const COZE_API_KEY = 'pat_hJvlpPpknYvkndwNjQMQmIprQgZzurjoreThDtUwwS4eDwkeBvYu2bmiwecVhu0y';
const COZE_API_BASE = 'https://api.coze.cn/v1';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface CozeResponse {
  code: number;
  message: string;
  data: {
    conversation_id: string;
    id: string;
    content: string;
    role: string;
  };
}

/**
 * 发送消息到扣子AI
 */
export async function sendMessageToCoze(
  message: string,
  conversationId?: string
): Promise<{ content: string; conversationId: string }> {
  try {
    const response = await fetch(`${COZE_API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        bot_id: '7445246784426147881', // 扣子机器人ID（如需修改请在此处更新）
        user_id: 'sdk-docs-user',
        query: message,
        conversation_id: conversationId,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data: CozeResponse = await response.json();
    
    if (data.code !== 0) {
      throw new Error(data.message || 'API request failed');
    }

    return {
      content: data.data.content,
      conversationId: data.data.conversation_id,
    };
  } catch (error) {
    console.error('Coze API Error:', error);
    throw error;
  }
}

/**
 * 流式发送消息到扣子AI（支持打字机效果）
 */
export async function* sendMessageStreamToCoze(
  message: string,
  conversationId?: string
): AsyncGenerator<string> {
  try {
    const response = await fetch(`${COZE_API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        bot_id: '7445246784426147881',
        user_id: 'sdk-docs-user',
        query: message,
        conversation_id: conversationId,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('Response body is null');
    }

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.trim());

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const json = JSON.parse(data);
            if (json.event === 'message' && json.data?.content) {
              yield json.data.content;
            }
          } catch (e) {
            // 忽略JSON解析错误
          }
        }
      }
    }
  } catch (error) {
    console.error('Coze Stream Error:', error);
    throw error;
  }
}
