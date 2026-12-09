// Loads every area's screen catalogue (product/<area>.screens.yaml) at build time and hands it to
// the <Screens> component through global data.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

module.exports = function screens(context) {
  const dir = path.join(context.siteDir, 'product');
  return {
    name: 'screens',
    getPathsToWatch() {
      return [path.join(dir, '*.screens.yaml')];
    },
    async loadContent() {
      const areas = {};
      const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
      for (const file of files.filter((f) => f.endsWith('.screens.yaml')).sort()) {
        areas[file.replace('.screens.yaml', '')] =
          yaml.load(fs.readFileSync(path.join(dir, file), 'utf8')) ?? [];
      }
      return { areas };
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
