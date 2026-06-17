import { defineConfig } from "vitest/config.js";

export default defineConfig({
  test: {
    environment: "node",
    include: ["challenges/**/*.test.ts"],
    testTimeout: 5_000
  }
});
