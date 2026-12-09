// CRC: crc-RepoCI.md | R30, R31, R33 | Test: test-RepoCI.md
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: [
      "packages/core/src/**/*.test.ts",
      "packages/core/bench/**/*.test.ts",
      "apps/web/src/**/*.test.ts",
      "apps/web/src/**/*.test.tsx",
    ],
    setupFiles: ["apps/web/src/test-setup.ts"],
  },
  resolve: {
    alias: {
      "@verko/core": path.resolve(
        import.meta.dirname,
        "packages/core/src/index.ts",
      ),
    },
  },
});
