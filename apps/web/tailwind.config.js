/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        editor: {
          bg: 'var(--editor-bg)',
          fg: 'var(--editor-fg)',
          border: 'var(--editor-border)',
          muted: 'var(--editor-muted)',
          accent: 'var(--editor-accent)',
          toolbar: 'var(--editor-toolbar-bg)',
          statusbar: 'var(--editor-statusbar-bg)',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
