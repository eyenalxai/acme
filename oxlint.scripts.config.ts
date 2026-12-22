import { noRestrictedImportsRule } from "@acme/oxlint-config"
import { defineConfig } from "oxlint"

export default defineConfig({
  categories: {
    correctness: "off",
    suspicious: "off",
    perf: "off",
    pedantic: "off",
    style: "off",
    restriction: "off",
  },
  rules: {
    "no-restricted-imports": noRestrictedImportsRule,
  },
})
