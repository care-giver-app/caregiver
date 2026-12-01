// The Redoc theme defines `process.env.DEBUG` for webpack. In the server (pre-render) bundle that
// turns the `debug` package's `process.env.DEBUG = namespaces` into `undefined = namespaces`, a
// syntax error. Nothing needs debug logging while pages are pre-rendered, so the server build gets
// this no-op instead. The browser build is untouched.
const path = require('path');

module.exports = function serverDebugStub() {
  return {
    name: 'server-debug-stub',
    configureWebpack(_config, isServer) {
      if (!isServer) return {};
      return { resolve: { alias: { debug$: path.join(__dirname, 'debug-noop.js') } } };
    },
  };
};
