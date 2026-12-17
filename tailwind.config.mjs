/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#1B7456',
          light: '#76B6A1',
          dark: '#155B44',
        },
        ink: {
          DEFAULT: '#1C1F1E',
          light: '#3E4644',
          muted: '#52605C',
        },
        surface: {
          DEFAULT: '#F7F8F7',
          subtle: '#EEF2F0',
          border: '#E1E6E3',
          night: '#161A19',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans SC"',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
        serif: [
          '"Noto Serif SC"',
          'Songti SC',
          'STSong',
          'serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      maxWidth: {
        prose: '768px',
        content: '1200px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
