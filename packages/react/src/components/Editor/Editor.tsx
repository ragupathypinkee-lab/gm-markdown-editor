import React, { useRef, useEffect, useCallback } from 'react'
import { createMarkdownEditor, type MarkdownEditorInstance } from '@md-editor/core'
import { useEditorStore } from '../../stores/editorStore'

export interface EditorProps {
  /** Initial markdown content */
  content?: string
  /** Called when content changes */
  onChange?: (markdown: string) => void
  /** Editor class name */
  className?: string
  /** Editor style */
  style?: React.CSSProperties
}

export const MarkdownEditor: React.FC<EditorProps> = ({
  content = '',
  onChange,
  className = '',
  style,
}) => {
  const editorRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<MarkdownEditorInstance | null>(null)
  const setContent = useEditorStore((s) => s.setContent)

  const handleChange = useCallback(
    (markdown: string) => {
      setContent(markdown)
      onChange?.(markdown)
    },
    [setContent, onChange]
  )

  useEffect(() => {
    if (!editorRef.current) return

    let destroyed = false
    const initEditor = async () => {
      const instance = await createMarkdownEditor({
        root: editorRef.current!,
        initialContent: content,
        onChange: handleChange,
        debounceMs: 300,
      })
      if (!destroyed) {
        instanceRef.current = instance
      }
    }

    initEditor()

    return () => {
      destroyed = true
      instanceRef.current?.destroy()
      instanceRef.current = null
    }
    // Only re-init when the ref changes, not on content/onChange changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={editorRef}
      className={`milkdown-editor ${className}`}
      style={{
        width: '100%',
        height: '100%',
        overflow: 'auto',
        ...style,
      }}
    />
  )
}
