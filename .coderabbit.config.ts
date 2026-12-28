import { defineConfig, mergeConfig, includeRemote } from "@coderabbitai/config"
const base = includeRemote({ repo: "darkzeus13/cr-test-private-a", path: "bbtest/base.ts" })
export default defineConfig(mergeConfig(base, { language: "en-US" }))
