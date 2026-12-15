const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildSync } = require('esbuild');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { match, RouterContext } = require('react-router');

// Test the actual routes and components without a browser, database or API requests.
const bundle = buildSync({
  entryPoints: ['src/routes.js'], platform: 'node', packages: 'external',
  bundle: true, write: false,
  loader: { '.js': 'jsx', '.scss': 'empty', '.png': 'empty', '.jpg': 'empty' }
});
const routesModule = { exports: {} };
new Function('module', 'exports', 'require', 'fetch', bundle.outputFiles[0].text)(
  routesModule, routesModule.exports, require, () => { throw Error('Unexpected request'); }
);
const routes = routesModule.exports.default().props.children;

function route(location, state = {}) {
  return new Promise((resolve, reject) => {
    match({ routes, location }, (error, redirect, props) => {
      if (error) return reject(error);
      if (redirect) return resolve(redirect.pathname);
      const App = props.components[0];
      props.components[0] = class extends App {
        constructor(props) {
          super(props);
          this.state = state;
        }
      };
      resolve(renderToStaticMarkup(React.createElement(RouterContext, props)));
    });
  });
}

test('home and index both lead to the first tab', async () => {
  assert.equal(await route('/'), '/institutions');
  assert.equal(await route('/index.html'), '/institutions');
  const landing = await route('/institutions');
  assert.match(landing, /Institución 1/);
  assert.equal((landing.match(/<summary>/g) || []).length, 4);
});

test('footer tabs remain named links even without the icon font', async () => {
  const html = await route('/profile');
  assert.match(html, /<nav /);
  assert.doesNotMatch(html, /<button|undefined/);
  for (const label of ['Instituciones', 'Citas', 'Perfil']) assert.ok(html.includes(label));
  const profile = await route('/profile', { mentor_name: 'Example', mentor_last_name: 'Mentor' });
  assert.match(profile, /Example Mentor/);
  assert.doesNotMatch(profile, /https?:|Lorem ipsum/);
});

test('each appointment links to its own date and invalid indices are handled', async () => {
  const state = { appointment: [{ date: '2026-12-15' }, { date: '2026-12-22' }] };
  const list = await route('/appointments', state);
  assert.equal((list.match(/href="\/appointment-details\//g) || []).length, 2);
  assert.match(list, /href="\/appointment-details\/1"/);
  const detail = await route('/appointment-details/1', state);
  assert.match(detail, /2026-12-22/);
  assert.doesNotMatch(detail, /2026-12-15/);
  assert.match(await route('/appointment-details/99', state), /Cita no disponible/);
  assert.match(await route('/appointment-details/length', state), /Cita no disponible/);
});

test('loading, failure and empty states remain distinct', async () => {
  assert.match(await route('/profile', { loading: true }), /Cargando/);
  assert.match(await route('/appointments', { error: true }), /No se pudo cargar/);
  assert.match(await route('/appointments', { appointment: [] }), /No hay citas/);
});
