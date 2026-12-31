import React from 'react';
import MDEditor, { MDEditorProps } from '@uiw/react-md-editor';
import '@uiw/react-md-editor/markdown-editor.css';
import { mdEditorStyles } from '@/services/mdEditorStyles';
import { cn } from '@/lib/utils';

export type MarkdownEditorProps = MDEditorProps;

const MarkdownEditor = ({ className, style, ...props }: MarkdownEditorProps) => (
  <div
    className="editor-wrapper w-full rounded-[12px] focus-within:ring-2 focus-within:ring-greenyp-600 focus-within:ring-offset-0 [&:focus-within_.w-md-editor]:border-greenyp-600"
    data-color-mode="light"
  >
    <style>{mdEditorStyles}</style>
    <MDEditor
      data-color-mode="light"
      preview="preview"
      hideToolbar={false}
      visibleDragbar={false}
      {...props}
      className={cn('w-full border border-gray-300 rounded-md', className)}
      style={{
        borderRadius: 12,
        padding: 8,
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
        ...style,
      }}
    />
  </div>
);

export default MarkdownEditor;
