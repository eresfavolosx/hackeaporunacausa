import * as esbuild from 'esbuild';
import * as sass from 'sass';
import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
const options = {
  entryPoints: ['src/index.js'],
  bundle: true,
  outfile: 'dist/bundle.js',
  loader: { '.js': 'jsx', '.png': 'file', '.jpg': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{
    name: 'styles',
    setup(build) {
      build.onLoad({ filter: /\.scss$/ }, ({ path }) => {
        const result = sass.compile(path);
        return { contents: result.css, loader: 'css' };
      });
    }
  }]
};
if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  await ctx.serve({ servedir: 'dist', host: '127.0.0.1', port: 8080, fallback: 'dist/index.html' });
} else {
  await esbuild.build(options);
}
