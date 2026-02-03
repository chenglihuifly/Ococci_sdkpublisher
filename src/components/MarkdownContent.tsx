import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        components={{
          // 自定义链接，使其在应用内导航
          a: ({ node, href, children, ...props }) => {
            const isExternal = href?.startsWith('http');
            if (isExternal) {
              return (
                <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                  {children}
                </a>
              );
            }
            return (
              <a href={href} {...props}>
                {children}
              </a>
            );
          },
          // 自定义引用块样式
          blockquote: ({ node, children, ...props }) => {
            const content = String(children);
            let variant = 'default';
            let title = '';

            if (content.includes('**提示**') || content.includes('**Tip**')) {
              variant = 'tip';
              title = '💡 提示';
            } else if (content.includes('**警告**') || content.includes('**Warning**')) {
              variant = 'warning';
              title = '⚠️ 警告';
            } else if (content.includes('**注意**') || content.includes('**Note**')) {
              variant = 'note';
              title = '📝 注意';
            } else if (content.includes('**成功**') || content.includes('**Success**')) {
              variant = 'success';
              title = '✅ 成功';
            }

            const bgColors: Record<string, string> = {
              tip: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
              warning:
                'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800',
              note: 'bg-gray-50 dark:bg-gray-900/30 border-gray-200 dark:border-gray-700',
              success:
                'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800',
              default: 'bg-gray-50 dark:bg-gray-900/30 border-gray-200 dark:border-gray-700',
            };

            return (
              <div
                className={`my-4 rounded-lg border-l-4 p-4 ${bgColors[variant]}`}
                {...props}
              >
                {title && <div className="font-semibold mb-2">{title}</div>}
                <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
