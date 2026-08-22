import { defineConfig } from 'vite'
import vike from 'vike/plugin'
import react from '@vitejs/plugin-react'
import path from 'path'

const mkfSrc = path.resolve(__dirname, 'modules', 'mobx-formkit', 'src')
const mfDevtoolsSrc = path.resolve(__dirname, 'modules', 'mobx-formkit-devtools', 'src')

export default defineConfig({
  base: process.env.REACT_DEV === '1' ? '/' : '/mobx-formkit-demo/',
  plugins: [
    react(),
    vike({
      prerender: true,
    }),
  ],
  resolve: {
    alias: [
      // mobx-formkit — develop against the submodule source
      { find: /^mobx-formkit$/, replacement: path.resolve(mkfSrc, 'index.ts') },
      { find: /^mobx-formkit\/lib$/, replacement: path.resolve(mkfSrc, 'index.ts') },
      { find: /^mobx-formkit\/lib\/(.+)$/, replacement: path.join(mkfSrc, '$1') },
      { find: /^mobx-formkit\/validators\/(.+)$/, replacement: path.join(mkfSrc, 'validators', '$1') },
      // `mobx-formkit/devtools` side-effect entry (global devtools hook +
      // form:new auto-registration), developed against the submodule source.
      { find: /^mobx-formkit\/devtools$/, replacement: path.resolve(mkfSrc, 'devtools.ts') },
      // mobx-react-form — the devtools submodule still resolves the form
      // package at runtime via require(); resolve the legacy name against
      // the renamed mobx-formkit source.
      { find: /^mobx-react-form$/, replacement: path.resolve(mkfSrc, 'index.ts') },
      // The devtools' src/load-form.ts uses a guarded runtime require() to
      // support both peer names in the published CJS build. ESM runtimes
      // (Vite SSR module runner, the browser bundle) have no `require`, so
      // resolve the peer here at build time — the only synchronous mechanism
      // ESM allows. In this repo the peer is the mobx-formkit source itself.
      { find: /^\.\/load-form$/, replacement: path.resolve(mkfSrc, 'index.ts') },
      { find: /^mobx-formkit-devtools\/react\/store$/, replacement: path.resolve(mfDevtoolsSrc, 'react', 'store.ts') },
      { find: /^mobx-formkit-devtools\/react$/, replacement: path.resolve(mfDevtoolsSrc, 'react', 'index.tsx') },
      { find: /^mobx-formkit-devtools$/, replacement: path.resolve(mfDevtoolsSrc, 'index.ts') },
      // lodash is CJS; lodash-es is the ESM twin with the same API. Aliasing
      // keeps named imports from the mobx-formkit source working in the
      // SSR module runner (and is what the lib itself does for its ESM build).
      { find: /^lodash$/, replacement: 'lodash-es' },
      { find: /^validatorjs$/, replacement: 'validatorjs/dist/validator.js' },
    ],
    // Force a single React/ReactDOM/MobX instance across the whole client
    // bundle. Without this, Vite bundles React twice (one in the main chunk
    // and another inside the mobx-formkit-devtools dock tree), which throws
    // "Minified React error #321" at runtime because hooks resolve against
    // the wrong dispatcher. Dedupe'ing the devtools package also prevents
    // the MobX store from being instantiated twice (once via the main entry,
    // once via the /react/store subpath), which broke the layout's reactivity
    // to the devtools dock width.
    dedupe: ['react', 'react-dom', 'mobx-formkit-devtools', 'mobx', 'mobx-react', 'mobx-react-lite'],
  },
  optimizeDeps: {
    include: [
      'classnames',
      'react-dock',
      'react-json-tree',
    ],
  },
  define: {
    MKF_SOURCE: JSON.stringify(path.resolve(__dirname, 'modules', 'mobx-formkit', 'src')),
    'process.env.NODE_ENV': JSON.stringify(process.env.REACT_DEV === '1' ? 'development' : 'production'),
  },
  css: {
    postcss: './postcss.config.js',
  },
  build: {
    outDir: 'build',
  },
  ssr: {
    noExternal: [
      /^@mui\//,
      /^@emotion\//,
      /^@dnd-kit\//,
      /^@headlessui\//,
      /^antd/,
      /^@ant-design/,
      /^rc-/,
      /^react-aria/,
      /^react-select/,
      /^dom-helpers/,
      /^react-transition-group/,
      // Bundle these into the SSR build so they share the same React instance
      // as the rest of the app during Vike prerender. Leaving them external
      // caused a second copy of React to be resolved from node_modules,
      // triggering "Minified React error #321" on prerender.
      'mobx-formkit',
      'mobx-formkit-devtools',
    ],
    external: ['prop-types'],
  },
})
