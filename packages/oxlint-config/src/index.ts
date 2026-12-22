import type { OxlintConfig } from "oxlint"

import type { OverridesConfig, RuleConfig } from "#base-config"

import {
  baseOverrides,
  basePlugins,
  baseRules,
  categories,
  noRestrictedImportsRule,
  rootIgnorePatterns,
  schemaFileOverrides,
} from "#base-config"
import {
  cloudflareEnv,
  cloudflareJsPlugins,
  cloudflareOptions,
  cloudflareOverrides,
  cloudflareRules,
} from "#cloudflare-config"
import {
  frontendJsPlugins,
  frontendOverrides,
  frontendPlugins,
  frontendRules,
  frontendSettings,
  webIgnorePatterns,
} from "#frontend-config"

type PluginConfig = NonNullable<OxlintConfig["plugins"]>
type SettingsConfig = NonNullable<OxlintConfig["settings"]>
type JsPluginsConfig = NonNullable<OxlintConfig["jsPlugins"]>

type CreateOxlintConfigOptions = {
  jsPlugins?: JsPluginsConfig
  ignorePatterns?: readonly string[]
  overrides?: OverridesConfig
  plugins?: PluginConfig
  rules?: RuleConfig
  settings?: SettingsConfig
}

type CreateFrontendOxlintConfigOptions = {
  ignorePatterns?: readonly string[]
  overrides?: OverridesConfig
}

const createOxlintConfig = ({
  ignorePatterns = rootIgnorePatterns,
  jsPlugins = cloudflareJsPlugins,
  overrides = [],
  plugins = basePlugins,
  rules = {},
  settings,
}: CreateOxlintConfigOptions = {}): OxlintConfig => {
  const config: OxlintConfig = {
    categories,
    env: cloudflareEnv,
    ignorePatterns: [...ignorePatterns],
    options: {
      ...cloudflareOptions,
      typeCheck: false,
    },
    overrides: [...cloudflareOverrides, ...baseOverrides, ...schemaFileOverrides, ...overrides],
    plugins,
    rules: {
      ...cloudflareRules,
      ...baseRules,
      ...rules,
    },
    jsPlugins,
  }

  if (settings !== undefined) {
    config.settings = settings
  }

  return config
}

const createFrontendOxlintConfig = ({
  ignorePatterns = webIgnorePatterns,
  overrides = [],
}: CreateFrontendOxlintConfigOptions = {}): OxlintConfig =>
  createOxlintConfig({
    ignorePatterns,
    jsPlugins: frontendJsPlugins,
    overrides: [...frontendOverrides, ...overrides],
    plugins: frontendPlugins,
    rules: frontendRules,
    settings: frontendSettings,
  })

export { createFrontendOxlintConfig, createOxlintConfig, noRestrictedImportsRule }
