import { useParams, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { DocLayout } from '@/components/DocLayout';
import { MarkdownContent } from '@/components/MarkdownContent';
import { docContents } from '@/data/docs';

export default function DocPage() {
  const { category, page, subpage } = useParams();
  const [mdContent, setMdContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // 构建文档 ID
  let docId = category || 'intro';
  if (subpage) {
    docId = `${category}-${page}-${subpage}`;
  } else if (page) {
    docId = `${category}-${page}`;
  }

  // 构建 Markdown 文件路径
  const mdPath = subpage 
    ? `/docs/${category}/${page}/${subpage}.md`
    : page
    ? `/docs/${category}/${page}.md`
    : `/docs/${category}.md`;

  useEffect(() => {
    // 尝试从 public/docs/ 加载 Markdown 文件
    fetch(mdPath)
      .then(response => {
        if (response.ok) {
          return response.text();
        }
        throw new Error('File not found');
      })
      .then(text => {
        setMdContent(text);
        setLoading(false);
      })
      .catch(() => {
        // 如果文件不存在，从 docs.ts 读取
        setMdContent(null);
        setLoading(false);
      });
  }, [mdPath]);

  // 获取标题
  const getTitle = () => {
    if (mdContent) {
      // 从 Markdown 中提取第一个 # 标题
      const match = mdContent.match(/^#\s+(.+)$/m);
      return match ? match[1] : '文档';
    }
    const doc = docContents[docId];
    return doc?.title || '文档';
  };

  if (loading) {
    return (
      <DocLayout>
        <div className="w-full max-w-4xl">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mb-8"></div>
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </DocLayout>
    );
  }

  // 如果有 Markdown 文件，使用它
  if (mdContent) {
    return (
      <DocLayout>
        <article className="w-full max-w-4xl">
          <MarkdownContent content={mdContent} />
        </article>
      </DocLayout>
    );
  }

  // 否则从 docs.ts 读取
  const doc = docContents[docId];

  if (!doc) {
    return <Navigate to="/404" replace />;
  }

  return (
    <DocLayout>
      <article className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">{doc.title}</h1>
        <MarkdownContent content={doc.content} />
      </article>
    </DocLayout>
  );
}
