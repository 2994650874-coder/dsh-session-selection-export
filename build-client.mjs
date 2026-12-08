import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = new URL('./', import.meta.url)
const { name } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
const { outputFiles: [bundle] } = await build({
  absWorkingDir: fileURLToPath(root), entryPoints: ['src/client/index.js'],
  bundle: true, format: 'cjs', platform: 'browser', target: 'es2022',
  external: ['react'], write: false,
})
const output = '// Generated from src/client/ by npm run build.\n'
  + 'window.__ModuleLoader__.load({ id: ' + JSON.stringify(name) + ', factory(require) {\n'
  + 'const module = { exports: {} };\n'
  + bundle.text + '\nreturn module.exports.default;\n} });\n'
const destination = new URL('client.js', root)
if (process.argv.includes('--check')) {
  if (await readFile(destination, 'utf8') !== output) throw Error('Client bundle is stale. Run npm run build.')
} else {
  await writeFile(destination, output)
}
