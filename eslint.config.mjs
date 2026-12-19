import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-plugin-prettier";
import unusedImports from "eslint-plugin-unused-imports";

export default [
  ...nextCoreWebVitals,
  {
    ignores: [
      "public/serviceWorker.js",
      "app/mcp/mcp_config.json",
      "app/mcp/mcp_config.default.json",
    ],
  },
  {
    plugins: { prettier, "unused-imports": unusedImports },
    rules: {
      "unused-imports/no-unused-imports": "warn",
      // Surface React Compiler diagnostics without blocking existing components.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
      "react-hooks/refs": "warn",
    },
  },
];
