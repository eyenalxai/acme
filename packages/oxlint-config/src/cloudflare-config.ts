import type { OxlintConfig } from "oxlint"

import cloudflare from "@cloudflare/oxlint-config"

type PluginConfig = NonNullable<OxlintConfig["plugins"]>
type RuleConfig = NonNullable<OxlintConfig["rules"]>
type OverridesConfig = NonNullable<OxlintConfig["overrides"]>
type JsPluginsConfig = NonNullable<OxlintConfig["jsPlugins"]>

// Compose the preset manually instead of using `extends`.
// Oxlint unions inherited plugins, so extends would keep the Vitest plugin.
// Enabled categories and rules would then include the Vitest rule set.
const isNonVitestRule = (rule: string): boolean => !rule.startsWith("vitest/")

const cloudflarePlugins: PluginConfig = (cloudflare.plugins ?? []).filter(
  (plugin) => plugin !== "vitest",
)

const cloudflareRules: RuleConfig = Object.fromEntries(
  Object.entries(cloudflare.rules ?? {}).filter(([rule]) => isNonVitestRule(rule)),
) as RuleConfig

const cloudflareOverrides: OverridesConfig = (cloudflare.overrides ?? []).flatMap((override) => {
  if (override.rules === undefined) {
    return [override]
  }

  const rules = Object.fromEntries(
    Object.entries(override.rules).filter(([rule]) => isNonVitestRule(rule)),
  ) as NonNullable<typeof override.rules>

  return Object.keys(rules).length === 0 ? [] : [{ ...override, rules }]
})

const cloudflareJsPlugins: JsPluginsConfig = cloudflare.jsPlugins ?? []

const cloudflareEnv = cloudflare.env

const cloudflareOptions = cloudflare.options

export {
  cloudflareEnv,
  cloudflareJsPlugins,
  cloudflareOptions,
  cloudflareOverrides,
  cloudflarePlugins,
  cloudflareRules,
}
