import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["challenges/**/*.test.ts"],
    testTimeout: 5_000
  }
});
