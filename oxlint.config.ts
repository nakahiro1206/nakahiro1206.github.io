import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["react", "typescript", "oxc", "import", "unicorn"],
  env: {
    browser: true,
  },
  rules: {
    eqeqeq: "warn",
    "import/no-cycle": "error",
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { allowConstantExport: true }],
  },
  ignorePatterns: ["public/draco/**"],
});
