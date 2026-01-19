
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/TODO-Angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/TODO-Angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 442, hash: 'ff15535ca9a49377bab137d47740e426f30a337671ff7577973a266f9e07d9ff', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 955, hash: 'c0088db12bee632838ed12eeb70b693a4ea1db94982931fd63154a04221e57b4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 5455, hash: '5042f9aa1e2c5e20bec1eee980ab2679919e136d87faa5085d4b1758c6c7b568', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
