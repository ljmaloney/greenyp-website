import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import rehypeSanitize from 'rehype-sanitize';
import { cn } from '@/lib/utils';

export interface MarkdownViewProps {
  /** Markdown string to render */
  source?: string;
  className?: string;
  style?: React.CSSProperties;
}

const remarkPlugins = [remarkGfm, remarkBreaks];
const rehypePlugins = [rehypeSanitize];

/**
 * Read-only Markdown renderer built on react-markdown. Raw HTML is not rendered and the
 * generated output is sanitized with rehype-sanitize (strips javascript: links etc.).
 */
const MarkdownView = ({ source = '', className, style }: MarkdownViewProps) => (
  <div
    className={cn(
      'markdown-view break-words bg-transparent',
      '[&_h1]:text-2xl [&_h1]:font-bold [&_h1]:my-2',
      '[&_h2]:text-xl [&_h2]:font-bold [&_h2]:my-2',
      '[&_h3]:text-lg [&_h3]:font-semibold [&_h3]:my-2',
      '[&_h4]:font-semibold [&_h4]:my-1',
      '[&_p]:my-1',
      '[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-1',
      '[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-1',
      '[&_blockquote]:border-l-4 [&_blockquote]:border-greenyp-600 [&_blockquote]:pl-3 [&_blockquote]:text-gray-600 [&_blockquote]:my-2',
      '[&_a]:text-greenyp-600 [&_a]:underline',
      '[&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-1',
      '[&_table]:border-collapse [&_th]:border [&_th]:px-2 [&_th]:py-1 [&_td]:border [&_td]:px-2 [&_td]:py-1',
      className,
    )}
    style={style}
  >
    <ReactMarkdown
      remarkPlugins={remarkPlugins}
      rehypePlugins={rehypePlugins}
      components={{
        a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
      }}
    >
      {source}
    </ReactMarkdown>
  </div>
);

export default MarkdownView;
