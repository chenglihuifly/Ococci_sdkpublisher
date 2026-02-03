import { useParams, Navigate } from 'react-router-dom';
import { DocLayout } from '@/components/DocLayout';
import { MarkdownContent } from '@/components/MarkdownContent';
import { docContents } from '@/data/docs';

export default function DocPage() {
  const { category, page, subpage } = useParams();

  // 构建文档 ID
  let docId = category || 'intro';
  if (subpage) {
    // 三级路径: /docs/android/build/gradle -> android-build-gradle
    docId = `${category}-${page}-${subpage}`;
  } else if (page) {
    // 二级路径: /docs/android/setup -> android-setup
    docId = `${category}-${page}`;
  }

  // 获取文档内容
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
