import { defineConfig } from "vite-plus";

// Used by `vp fmt`, `vp lint` and `vp check` only, Astro does not read this file
export default defineConfig({
  fmt: {
    printWidth: 80,
    sortPackageJson: false,
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: { typeAware: true, typeCheck: true },
  },
});
