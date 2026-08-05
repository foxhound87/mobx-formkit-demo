// Generates build/sitemap.xml listing every prerendered page of the demo
// site. The list of form demos is read from the prerendered build output
// (build/form/*) so it always stays in sync with what was actually
// generated. Falls back to the static list when run standalone (seo:sitemap)
// before a prerender has happened.
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://foxhound87.github.io/mobx-react-form-demo';

const STATIC_ROUTES = ['/', '/browse-demos/'];

// Fallback list, only used when build/form/ does not exist yet. Source of
// truth for the demo keys is src/forms/seo.ts (ALL_FORM_KEYS).
const FORM_KEYS = [
  'login',
  'registerSimple',
  'validationDvr',
  'validationVjf',
  'validationAsync',
  'validationZod',
  'arrays',
  'nestedFields',
  'dynamicFieldsSelect',
  'interceptors',
  'observers',
  'composer',
  'bindingsDemo',
  'reactiveComputed',
  'crossValidation',
  'nestedComposition',
  'wizard',
  'reactSelect',
  'reactMultiSelect',
  'registerMaterial',
  'materialAdvanced',
  'companySimple',
  'companyWidgets',
  'headlessUI',
  'antd',
  'aria',
  'markdown',
  'fileUpload',
  'sortableList',
  'bubbleErrors',
];

function formKeysFromBuild(buildDir) {
  const formDir = path.join(buildDir, 'form');
  if (!fs.existsSync(formDir)) return null;
  const keys = fs
    .readdirSync(formDir, { withFileTypes: true })
    .filter(d => d.isDirectory() && fs.existsSync(path.join(formDir, d.name, 'index.html')))
    .map(d => d.name)
    .sort((a, b) => FORM_KEYS.indexOf(a) - FORM_KEYS.indexOf(b));
  return keys.length ? keys : null;
}

const buildDir = path.resolve(__dirname, '..', 'build');
const formKeys = formKeysFromBuild(buildDir) || FORM_KEYS;

const today = new Date().toISOString().slice(0, 10);
const homeModified = today;
const demoModified = today;

const urlEntry = (loc, lastmod, changefreq, priority) =>
  `  <url>\n` +
  `    <loc>${loc}</loc>\n` +
  `    <lastmod>${lastmod}</lastmod>\n` +
  `    <changefreq>${changefreq}</changefreq>\n` +
  `    <priority>${priority}</priority>\n` +
  `  </url>`;

const entries = [];
entries.push(urlEntry(`${SITE_URL}/`, homeModified, 'weekly', '1.0'));
entries.push(urlEntry(`${SITE_URL}/browse-demos/`, homeModified, 'weekly', '0.8'));
for (const key of formKeys) {
  entries.push(urlEntry(`${SITE_URL}/form/${key}/`, demoModified, 'monthly', '0.6'));
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries.join('\n') +
  `\n</urlset>\n`;

const outDir = path.resolve(__dirname, '..', 'build');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const outFile = path.join(outDir, 'sitemap.xml');
fs.writeFileSync(outFile, sitemap);
console.log(`Generated ${outFile} with ${entries.length} URLs`);
