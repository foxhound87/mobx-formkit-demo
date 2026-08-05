let validatorjs;

if (import.meta.env.SSR) {
  const Module = await import('module');
  const require = Module.default.createRequire(import.meta.url);
  validatorjs = require('validatorjs');
} else {
  const mod = await import('validatorjs');
  validatorjs = mod.default || mod;
}

export default validatorjs;
