import { create } from 'zustand'

export interface EditorState {
  /** Current file path */
  filePath: string | null
  /** Current file name */
  fileName: string | null
  /** Whether the document has unsaved changes */
  isDirty: boolean
  /** Current theme */
  theme: 'light' | 'dark'
  /** Current markdown content */
  content: string
  /** Word count */
  wordCount: number
  /** Character count */
  charCount: number
  /** Line count */
  lineCount: number
  /** Whether the sidebar is visible */
  sidebarVisible: boolean

  // Actions
  setFilePath: (path: string | null) => void
  setFileName: (name: string | null) => void
  setDirty: (dirty: boolean) => void
  setTheme: (theme: 'light' | 'dark') => void
  setContent: (content: string) => void
  setWordCount: (count: number) => void
  setCharCount: (count: number) => void
  setLineCount: (count: number) => void
  toggleSidebar: () => void
  reset: () => void
}

const initialState = {
  filePath: null,
  fileName: null,
  isDirty: false,
  theme: 'dark' as const,
  content: '',
  wordCount: 0,
  charCount: 0,
  lineCount: 0,
  sidebarVisible: false,
}

export const useEditorStore = create<EditorState>((set) => ({
  ...initialState,

  setFilePath: (path) => set({ filePath: path }),
  setFileName: (name) => set({ fileName: name }),
  setDirty: (dirty) => set({ isDirty: dirty }),
  setTheme: (theme) => set({ theme }),
  setContent: (content) => {
    const words = content.trim() ? content.trim().split(/\s+/).length : 0
    const chars = content.length
    const lines = content.split('\n').length
    set({ content, wordCount: words, charCount: chars, lineCount: lines, isDirty: true })
  },
  setWordCount: (count) => set({ wordCount: count }),
  setCharCount: (count) => set({ charCount: count }),
  setLineCount: (count) => set({ lineCount: count }),
  toggleSidebar: () => set((state) => ({ sidebarVisible: !state.sidebarVisible })),
  reset: () => set(initialState),
}))
