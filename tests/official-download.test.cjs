const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const stable = 'https://github.com/pellegriny2020/LUCRO-NA-TELA-ATUALIZACOES/releases/latest/download/Lucro-na-Tela.apk';
const source = fs.readFileSync('assets/official-download.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const release = {name: 'Lucro na Tela 1.2.85', tag_name: 'v1085', draft: false, prerelease: false,
  assets: [{name: 'Lucro-na-Tela.apk', state: 'uploaded', browser_download_url: 'https://github.com/pellegriny2020/LUCRO-NA-TELA-ATUALIZACOES/releases/download/v1085/Lucro-na-Tela.apk'}]};
async function run(data = release, offline = false) {
  const text = {textContent: 'Versão 1.2.84 para Android'};
  const c = {document: {readyState: 'complete', querySelectorAll: () => [text]}, fetch: async () => {
    if (offline) throw new Error('offline'); return {ok: true, json: async () => data};
  }};
  vm.runInNewContext(source, c);
  await new Promise(resolve => setImmediate(resolve));
  return text.textContent;
}
test('todos os downloads usam latest com nome fixo, inclusive sem JavaScript', () => {
  const links = [...html.matchAll(/href="([^\"]+\.apk)"/g)].map(x => x[1]);
  assert.ok(links.length >= 1);
  assert.match(html, /<a[^>]+id="official-download"[^>]+href="[^"]+\.apk"/);
  assert.ok(links.every(x => x === stable));
  assert.ok(!html.includes('v1077/Lucro-na-Tela-Pro-v19.apk'));
  assert.ok(!html.includes('1.2.77'));
});
test('mostra a versão de uma release oficial canônica com APK disponível', async () => {
  assert.equal(await run(), 'Versão 1.2.85 para Android');
});
test('falha da API mantém versão conhecida e não controla os links', async () => {
  assert.equal(await run(release, true), 'Versão 1.2.84 para Android');
  assert.ok(!source.includes('.href ='));
});
test('ignora prévias, rascunhos, tag inválida e arquivo externo ou ausente', async () => {
  const invalid = [{...release, prerelease: true}, {...release, draft: true}, {...release, tag_name: 'teste-1085'},
    {...release, assets: []}, {...release, assets: [{...release.assets[0], browser_download_url: 'https://outro.example/app.apk'}]}];
  for (const data of invalid) assert.equal(await run(data), 'Versão 1.2.84 para Android');
});
