import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import { varlockVitePlugin } from "@varlock/vite-integration"
import viteReact from "@vitejs/plugin-react"
import process from "node:process"
import { defineConfig } from "vite"

export default defineConfig({
  server: {
    host: process.env.HOST ?? "127.0.0.1",
    port: Number(process.env.PORT ?? 3000),
    strictPort: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
  environments: {
    // The client entry ceiling. The server chunks are not budgeted.
    client: {
      build: {
        chunkSizeWarningLimit: 380,
      },
    },
  },
  plugins: [varlockVitePlugin(), tanstackStart(), viteReact({ compiler: true }), tailwindcss()],
})
