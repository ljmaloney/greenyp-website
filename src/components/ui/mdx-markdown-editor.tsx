import React, { useEffect, useMemo, useRef } from 'react';
import {
  MDXEditor,
  type MDXEditorMethods,
  BoldItalicUnderlineToggles,
  BlockTypeSelect,
  CreateLink,
  ListsToggle,
  UndoRedo,
  Separator,
  headingsPlugin,
  linkPlugin,
  linkDialogPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  toolbarPlugin,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import { cn } from '@/lib/utils';

const ALLOWED_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

/** Only allow absolute http(s)/mailto/tel links - rejects javascript:, data:, etc. */
export const isSafeUrl = (url: string): boolean => {
    const trimmed = (url || '').trim();
    if (!trimmed) return false;
    try {
        return ALLOWED_URL_PROTOCOLS.has(new URL(trimmed).protocol);
  } catch {
    return false;
  }
};

export interface MdxMarkdownEditorProps {
  /** Markdown string */
  value?: string;
  /** Called with the new Markdown string whenever content changes */
  onChange?: (value?: string) => void;
  /** Editor height in px (matches markdown-editor's `height` prop) */
  height?: number | string;
  placeholder?: string;
  readOnly?: boolean;
  /** Accepted for drop-in compatibility with markdown-editor; ignored (always WYSIWYG). */
  preview?: string;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

const editorStyles = `
  .greenyp-mdx .mdxeditor-toolbar {
    background: #f3f4f6;
    border-bottom: 1px solid #cbd5e0;
    border-radius: 0;
    padding: 6px 8px;
  }
  .greenyp-mdx .mdxeditor-toolbar button:hover { background: #dcfce7; }
  .greenyp-mdx .mdxeditor-toolbar [data-state='on'],
  .greenyp-mdx .mdxeditor-toolbar button[aria-pressed='true'] { background: #bbf7d0; color: #166534; }
  .greenyp-mdx .greenyp-mdx-content { padding: 12px; font-family: Inter, sans-serif; min-height: 100%; }
  .greenyp-mdx .greenyp-mdx-content h2 { font-size: 1.5rem; font-weight: 700; margin: 0.75em 0 0.4em; }
  .greenyp-mdx .greenyp-mdx-content h3 { font-size: 1.25rem; font-weight: 600; margin: 0.75em 0 0.4em; }
  .greenyp-mdx .greenyp-mdx-content ul { list-style: disc; padding-left: 1.5rem; }
  .greenyp-mdx .greenyp-mdx-content ol { list-style: decimal; padding-left: 1.5rem; }
  .greenyp-mdx .greenyp-mdx-content blockquote { border-left: 4px solid #16a34a; padding-left: 12px; color: #4b5563; margin: 0.5em 0; }
  .greenyp-mdx .greenyp-mdx-content a { color: #16a34a; text-decoration: underline; }
`;

/**
 * WYSIWYG Markdown editor built on MDXEditor. Accepts and emits plain Markdown.
 * Deliberately restricted: bold, italic, H2/H3, bullet/numbered lists, quotes and validated links.
 * No source/HTML editing, images, tables or embeds.
 */
const MdxMarkdownEditor = ({
  value = '',
  onChange,
  height = 200,
  placeholder,
  readOnly,
  className,
  style,
  id,
}: MdxMarkdownEditorProps) => {
  const editorRef = useRef<MDXEditorMethods>(null);
  const lastEmitted = useRef<string>(value);

  // MDXEditor is uncontrolled: push external value changes (form reset, loaded data) into it.
  useEffect(() => {
    if (value !== lastEmitted.current && editorRef.current) {
      lastEmitted.current = value;
      editorRef.current.setMarkdown(value);
    }
  }, [value]);

  const plugins = useMemo(
    () => [
      headingsPlugin({ allowedHeadingLevels: [2, 3] }),
      listsPlugin(),
      quotePlugin(),
      linkPlugin({ validateUrl: isSafeUrl }),
      linkDialogPlugin(),
      markdownShortcutPlugin(),
      toolbarPlugin({
        toolbarContents: () => (
          <>
            <UndoRedo />
            <Separator />
            <BoldItalicUnderlineToggles options={['Bold', 'Italic']} />
            <Separator />
            <BlockTypeSelect />
            <Separator />
            <ListsToggle options={['bullet', 'number']} />
            <Separator />
            <CreateLink />
          </>
        ),
      }),
    ],
    [],
  );

  return (
    <div
      id={id}
      className={cn(
        'greenyp-mdx w-full overflow-hidden rounded-[12px] border border-gray-300 bg-white focus-within:border-greenyp-600 focus-within:ring-2 focus-within:ring-greenyp-600',
        className,
      )}
      style={style}
    >
      <style>{editorStyles}</style>
      <MDXEditor
        ref={editorRef}
        markdown={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(md) => {
          lastEmitted.current = md;
          onChange?.(md);
        }}
        plugins={plugins}
        className="light-theme"
        contentEditableClassName="greenyp-mdx-content"
      />
      <style>{`.greenyp-mdx .mdxeditor-root-contenteditable { height: ${typeof height === 'number' ? `${height}px` : height}; overflow-y: auto; }`}</style>
    </div>
  );
};

export default MdxMarkdownEditor;
