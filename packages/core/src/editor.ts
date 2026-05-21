import { Editor, rootCtx, defaultValueCtx, editorViewCtx } from '@milkdown/kit/core'
import { commonmark } from '@milkdown/preset-commonmark'
import { gfm } from '@milkdown/preset-gfm'
import { prism } from '@milkdown/plugin-prism'
import { nord } from '@milkdown/theme-nord'
import { getMarkdown, replaceAll } from '@milkdown/kit/utils'

export interface EditorOptions {
  /** Initial markdown content */
  initialContent?: string
  /** Editor root container element */
  root: HTMLElement
  /** Called when content changes (debounced) */
  onChange?: (markdown: string) => void
  /** Debounce time in ms for onChange callback */
  debounceMs?: number
}

export interface MarkdownEditorInstance {
  /** Get current markdown content */
  getMarkdown: () => Promise<string>
  /** Set markdown content */
  setMarkdown: (content: string) => Promise<void>
  /** Focus the editor */
  focus: () => void
  /** Destroy the editor */
  destroy: () => void
  /** Get the underlying Milkdown editor */
  editor: Editor
}

export async function createMarkdownEditor(
  options: EditorOptions
): Promise<MarkdownEditorInstance> {
  const {
    initialContent = '',
    root,
    onChange,
    debounceMs = 300,
  } = options

  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  const editor = Editor.make()
    .config((ctx) => {
      ctx.set(rootCtx, root)
      ctx.set(defaultValueCtx, initialContent)
    })
    .config(nord)
    .use(commonmark)
    .use(gfm)
    .use(prism)

  await editor.create()

  // Set up onChange listener
  if (onChange) {
    editor.action((ctx) => {
      const view = ctx.get(editorViewCtx)
      if (!view) return

      const updateHandler = () => {
        if (debounceTimer) clearTimeout(debounceTimer)
        debounceTimer = setTimeout(() => {
          try {
            const md = editor.action((ctx) => getMarkdown()(ctx))
            if (typeof md === 'string') {
              onChange(md)
            }
          } catch {
            // Silently ignore serialization errors during typing
          }
        }, debounceMs)
      }

      view.dom.addEventListener('input', updateHandler)
    })
  }

  return {
    getMarkdown: async () => {
      try {
        const md = editor.action((ctx) => getMarkdown()(ctx))
        return typeof md === 'string' ? md : ''
      } catch {
        return ''
      }
    },
    setMarkdown: async (content: string) => {
      editor.action((ctx) => {
        replaceAll(content)(ctx)
      })
    },
    focus: () => {
      editor.action((ctx) => {
        const view = ctx.get(editorViewCtx)
        ;(view as { focus?: () => void } | undefined)?.focus?.()
      })
    },
    destroy: () => {
      if (debounceTimer) clearTimeout(debounceTimer)
      editor.destroy()
    },
    editor,
  }
}
