const defaultConfig = require("@ui/components/postcss.config");

module.exports = {
  plugins: {
    ...defaultConfig.plugins,
    autoprefixer: {},
    cssnano: { preset: ["default", { calc: false }] },
  },
};
