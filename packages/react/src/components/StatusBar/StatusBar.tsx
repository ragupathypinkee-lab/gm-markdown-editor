import React from 'react'
import { useEditorStore } from '../../stores/editorStore'

export interface StatusBarProps {
  className?: string
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const wordCount = useEditorStore((s) => s.wordCount)
  const charCount = useEditorStore((s) => s.charCount)
  const lineCount = useEditorStore((s) => s.lineCount)
  const theme = useEditorStore((s) => s.theme)

  return (
    <div className={`status-bar ${className}`} data-theme={theme}>
      <div className="status-left">
        <span>Markdown</span>
        <span>UTF-8</span>
      </div>
      <div className="status-right">
        <span>Lines: {lineCount}</span>
        <span>Words: {wordCount}</span>
        <span>Chars: {charCount}</span>
      </div>
    </div>
  )
}
