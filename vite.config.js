import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      config: {
        theme: {
          extend: {
            keyframes: {
              rotatePause: {
                "0%": { transform: "rotate(0deg)" },
                "80%": { transform: "rotate(360deg)" },
                "100%": { transform: "rotate(360deg)" },
              },
            },
            animation: {
              rotatePause: "rotatePause 4s linear infinite",
            },
          },
        },
      },
    }),
  ],
})
