import { defineConfig } from 'vite'
import vike from 'vike/plugin'
import react from '@vitejs/plugin-react'
import path from 'path'

const mkfSrc = path.resolve(__dirname, 'modules', 'mobx-formkit', 'src')
const mrfDevtoolsSrc = path.resolve(__dirname, 'modules', 'mobx-react-form-devtools', 'src')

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
      // mobx-react-form — the devtools submodule is unchanged and still imports
      // the old package name; resolve it against the renamed mobx-formkit source.
      { find: /^mobx-react-form$/, replacement: path.resolve(mkfSrc, 'index.ts') },
      { find: 'mobx-react-form-devtools', replacement: mrfDevtoolsSrc },
      // lodash is CJS; lodash-es is the ESM twin with the same API. Aliasing
      // keeps named imports from the mobx-formkit source working in the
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
      'mobx-react-form-devtools',
    ],
    external: ['prop-types'],
  },
})
