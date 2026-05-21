export interface FileFilter {
  name: string
  extensions: string[]
}

export interface FileWatchEvent {
  type: 'create' | 'modify' | 'delete'
  path: string
}

export type FileWatchCallback = (event: FileWatchEvent) => void

export interface FileSystemAdapter {
  /** Read file content as text */
  readFile(path: string): Promise<string>
  /** Write content to file */
  writeFile(path: string, content: string): Promise<void>
  /** Open a file picker dialog, returns file path or null */
  openFilePicker(filters?: FileFilter[]): Promise<{ path: string; content: string } | null>
  /** Open a save file picker dialog, returns file path or null */
  saveFilePicker(defaultPath?: string, filters?: FileFilter[]): Promise<string | null>
  /** Check if a path is a directory */
  stat(path: string): Promise<{ isDirectory: boolean; isFile: boolean; size: number; mtime: number }>
  /** List directory contents */
  readDirectory(path: string): Promise<Array<{ name: string; path: string; isDirectory: boolean }>>
  /** Watch directory for changes (optional) */
  watchDirectory?(path: string, callback: FileWatchCallback): () => void
}

export class WebFileSystemAdapter implements FileSystemAdapter {
  private fileHandle: FileSystemFileHandle | null = null

  async readFile(_path: string): Promise<string> {
    if (!this.fileHandle) {
      throw new Error('No file is currently open. Use openFilePicker first.')
    }
    const file = await this.fileHandle.getFile()
    return file.text()
  }

  async writeFile(_path: string, content: string): Promise<void> {
    if (!this.fileHandle) {
      throw new Error('No file is currently open. Use openFilePicker or saveFilePicker first.')
    }
    const writable = await this.fileHandle.createWritable()
    await writable.write(content)
    await writable.close()
  }

  async openFilePicker(
    filters?: FileFilter[]
  ): Promise<{ path: string; content: string } | null> {
    const pickerOpts: Record<string, unknown> = {}
    if (filters && filters.length > 0 && 'showOpenFilePicker' in window) {
      pickerOpts.types = filters.map((f) => ({
        description: f.name,
        accept: {
          'text/plain': f.extensions.map((ext) => `.${ext}`),
        },
      }))
    }

    try {
      const [handle] = await (window as unknown as { showOpenFilePicker: (opts?: Record<string, unknown>) => Promise<[FileSystemFileHandle]> }).showOpenFilePicker(pickerOpts)
      this.fileHandle = handle
      const file = await handle.getFile()
      const content = await file.text()
      return { path: file.name, content }
    } catch {
      return null
    }
  }

  async saveFilePicker(
    defaultPath?: string,
    filters?: FileFilter[]
  ): Promise<string | null> {
    const pickerOpts: Record<string, unknown> = {}
    if (defaultPath) {
      pickerOpts.suggestedName = defaultPath
    }
    if (filters && filters.length > 0 && 'showSaveFilePicker' in window) {
      pickerOpts.types = filters.map((f) => ({
        description: f.name,
        accept: {
          'text/plain': f.extensions.map((ext) => `.${ext}`),
        },
      }))
    }

    try {
      const handle = await (window as unknown as { showSaveFilePicker: (opts?: Record<string, unknown>) => Promise<FileSystemFileHandle> }).showSaveFilePicker(pickerOpts)
      this.fileHandle = handle
      return handle.name
    } catch {
      return null
    }
  }

  async stat(_path: string): Promise<{ isDirectory: boolean; isFile: boolean; size: number; mtime: number }> {
    // Web File System Access API doesn't have a direct stat equivalent
    throw new Error('stat() is not supported in WebFileSystemAdapter')
  }

  async readDirectory(_path: string): Promise<Array<{ name: string; path: string; isDirectory: boolean }>> {
    throw new Error('readDirectory() is not supported in WebFileSystemAdapter')
  }
}
