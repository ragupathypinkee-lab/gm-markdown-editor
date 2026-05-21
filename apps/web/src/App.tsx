import React, { useCallback, useEffect, useRef } from 'react'
import { MarkdownEditor } from '@md-editor/react'
import { Toolbar } from '@md-editor/react'
import { StatusBar } from '@md-editor/react'
import { useEditorStore } from '@md-editor/react'
import { WebFileSystemAdapter } from '@md-editor/core'

const DEFAULT_CONTENT = `# Welcome to Markdown Editor

A **Typora-like** WYSIWYG Markdown editor built with React + Milkdown.

## Features

- WYSIWYG editing
- GFM support (tables, task lists, strikethrough)
- Code syntax highlighting
- Light/Dark theme
- File open/save

## Code Example

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\`

## Table

| Feature | Status |
|---------|--------|
| CommonMark | ✅ |
| GFM | ✅ |
| Math | 🔜 |
| Mermaid | 🔜 |

## Task List

- [x] Project setup
- [x] Milkdown integration
- [ ] Math formula support
- [ ] Mermaid diagram support

> Start editing to see the magic! ✨
`

const App: React.FC = () => {
  const theme = useEditorStore((s) => s.theme)
  const setContent = useEditorStore((s) => s.setContent)
  const setFileName = useEditorStore((s) => s.setFileName)
  const setFilePath = useEditorStore((s) => s.setFilePath)
  const setDirty = useEditorStore((s) => s.setDirty)
  const fsRef = useRef(new WebFileSystemAdapter())

  // Set initial content stats on mount
  useEffect(() => {
    setContent(DEFAULT_CONTENT)
    setDirty(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Apply theme class to html element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  // Use ref for onChange to avoid stale closure
  const onChangeRef = useRef(setContent)
  onChangeRef.current = setContent

  const handleChange = useCallback((markdown: string) => {
    onChangeRef.current(markdown)
  }, [])

  const handleOpenFile = useCallback(async () => {
    const result = await fsRef.current.openFilePicker([
      { name: 'Markdown', extensions: ['md', 'markdown', 'txt'] },
    ])
    if (result) {
      setFileName(result.path)
      setFilePath(result.path)
      setContent(result.content)
      setDirty(false)
    }
  }, [setFileName, setFilePath, setContent, setDirty])

  const handleSaveFile = useCallback(async () => {
    const { filePath, content } = useEditorStore.getState()
    if (filePath) {
      await fsRef.current.writeFile(filePath, content)
      setDirty(false)
    } else {
      const name = await fsRef.current.saveFilePicker('untitled.md', [
        { name: 'Markdown', extensions: ['md', 'markdown'] },
      ])
      if (name) {
        setFileName(name)
        setFilePath(name)
        await fsRef.current.writeFile(name, content)
        setDirty(false)
      }
    }
  }, [setFileName, setFilePath, setDirty])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        handleSaveFile()
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault()
        handleOpenFile()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleSaveFile, handleOpenFile])

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden" data-theme={theme}>
      <Toolbar />
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-4xl h-full px-8 py-12 overflow-auto">
            <MarkdownEditor
              content={DEFAULT_CONTENT}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
      <StatusBar />
    </div>
  )
}

export default App
