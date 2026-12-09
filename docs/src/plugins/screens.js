// Loads every area's screen catalogue (product/<area>.screens.yaml) at build time and hands it to
// the <Screens> component through global data. Screens not yet moved out of PRD.md are listed by
// name only, so an exit into one of them still draws as a screen in another area (ADR 0014).
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

module.exports = function screens(context) {
  const dir = path.join(context.siteDir, 'product');
  const prd = path.join(context.siteDir, 'PRD.md');
  return {
    name: 'screens',
    getPathsToWatch() {
      return [path.join(dir, '*.screens.yaml'), prd];
    },
    async loadContent() {
      const areas = {};
      const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
      for (const file of files.filter((f) => f.endsWith('.screens.yaml')).sort()) {
        areas[file.replace('.screens.yaml', '')] =
          yaml.load(fs.readFileSync(path.join(dir, file), 'utf8')) ?? [];
      }
      const elsewhere = fs.existsSync(prd)
        ? [...fs.readFileSync(prd, 'utf8').matchAll(/^- screen: (.+)$/gm)].map((m) => m[1].trim())
        : [];
      return { areas, elsewhere };
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
