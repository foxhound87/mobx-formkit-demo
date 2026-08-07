import { defineConfig } from 'vite'
import vike from 'vike/plugin'
import react from '@vitejs/plugin-react'
import path from 'path'

const mrfSrc = path.resolve(__dirname, 'modules', 'mobx-react-form', 'src')
const mrfDevtoolsSrc = path.resolve(__dirname, 'modules', 'mobx-react-form-devtools', 'src')

export default defineConfig({
  base: process.env.REACT_DEV === '1' ? '/' : '/mobx-react-form-demo/',
  plugins: [
    react(),
    vike({
      prerender: true,
    }),
  ],
  resolve: {
    alias: [
      // mobx-react-form — develop against the submodule source
      { find: /^mobx-react-form$/, replacement: path.resolve(mrfSrc, 'index.ts') },
      { find: /^mobx-react-form\/lib$/, replacement: path.resolve(mrfSrc, 'index.ts') },
      { find: /^mobx-react-form\/lib\/(.+)$/, replacement: path.join(mrfSrc, '$1') },
      { find: /^mobx-react-form\/validators\/(.+)$/, replacement: path.join(mrfSrc, 'validators', '$1') },
      { find: 'mobx-react-form-devtools', replacement: mrfDevtoolsSrc },
      // lodash is CJS; lodash-es is the ESM twin with the same API. Aliasing
      // keeps named imports from the mobx-react-form source working in the
      // SSR module runner (and is what the lib itself does for its ESM build).
      { find: /^lodash$/, replacement: 'lodash-es' },
      { find: /^validatorjs$/, replacement: 'validatorjs/dist/validator.js' },
    ],
    // Force a single React/ReactDOM instance across the whole client bundle.
    // Without this, Vite was bundling React twice (one in the main chunk and
    // another inside the mobx-react-form-devtools/react-dock tree), which
    // throws "Minified React error #321" at runtime because hooks resolve
    // against the wrong dispatcher.
    // Force a single React/ReactDOM/devtools-store instance across the whole
    // client bundle. Without this, Vite was bundling React twice (one in the
    // main chunk and another inside the mobx-react-form-devtools/react-dock
    // tree), which throws "Minified React error #321" at runtime because
    // hooks resolve against the wrong dispatcher. Dedupe'ing the devtools
    // package also prevents the MobX store from being instantiated twice
    // (once via the main entry, once via the /store subpath), which broke
    // the layout's reactivity to the devtools dock width.
    dedupe: ['react', 'react-dom', 'mobx-react-form-devtools', 'mobx', 'mobx-react', 'mobx-react-lite'],
  },
  optimizeDeps: {
    include: [
      'classnames',
      'react-dock',
      'react-json-tree',
    ],
  },
  define: {
    MRF_SOURCE: JSON.stringify(path.resolve(__dirname, 'modules', 'mobx-react-form', 'src')),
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
      'mobx-react-form',
      'mobx-react-form-devtools',
    ],
    external: ['prop-types'],
  },
})
