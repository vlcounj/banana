// @ts-check
const tseslint = require("typescript-eslint");
const { baseConfig, baseHtmlConfig } = require("./../../eslint.config.base");

module.exports = tseslint.config(
  {
    ...baseConfig,
    rules: {
      ...baseConfig.rules,
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "lib",
          style: "camelCase",
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: ["attribute", "element"],
          prefix: "lib",
          style: "kebab-case",
        },
      ],
    },
  },
  baseHtmlConfig,
);
