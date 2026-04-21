/* eslint-disable */
import path from "path"
import { defineConfig } from "vite"

export default defineConfig(({ command, mode, ssrBuild }) => {
  return {
    base: "/hitherwood/",
    build: {
      outDir: "./dist",
      emptyOutDir: true,
      minify: "esbuild",
      manifest: true,
      sourcemap: true,
    },
    server: {
      origin: "http://localhost",
      port: 5173,
      strictPort: true,
      hot: true,
      hmr: {
        port: 5174,
        host: "127.0.0.1",
      },
    },
    preview: {
      port: 5173,
      strictPort: true,
    },
    open: true,
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            "import",
            "color-functions",
            "global-builtin",
            "legacy-js-api",
            "if-function",
          ],
        },
      },
    },
  }
})
