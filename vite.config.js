import { defineConfig } from "vite";
import { rmSync } from "node:fs";

function stripLocalMusic() {
  return {
    name: "strip-local-music",
    apply: "build",
    closeBundle() {
      rmSync("dist/music", { recursive: true, force: true });
    },
  };
}

export default defineConfig({
  plugins: [stripLocalMusic()],
  server: {
    watch: {

      ignored: [
        "**/.*", 
        "**/.*.tmpdir/**",
        "**/*.tmpdir/**",
        "**/*.tmp",
        "**/node_modules/**",
        "**/dist/**",
      ],
    },
  },
});
