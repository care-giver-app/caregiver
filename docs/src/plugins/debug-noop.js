// A stand-in for the `debug` package in the server bundle (see server-debug-stub.js).
function createDebug() {
  const log = () => {};
  log.enabled = false;
  log.extend = () => createDebug();
  return log;
}
createDebug.enable = () => {};
createDebug.disable = () => '';
createDebug.enabled = () => false;
module.exports = createDebug;
module.exports.default = createDebug;
