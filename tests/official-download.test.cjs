const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const stable = 'https://play.google.com/store/apps/details?id=br.app.lucronatela';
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
test('os quatro botões, rodapé e assinatura abrem a ficha oficial mesmo sem JS', () => {
  assert.equal(html.split('href="' + stable + '"').length - 1, 6);
  for (const id of ['official-download', 'subscribe']) {
    assert.ok(html.split('id="'+id+'"')[1].split('>')[0].includes('href="'+stable+'"'));
  }
  assert.doesNotMatch(html, /href="[^"]+\.apk"|PLAY_STORE_LIVE|href="#download"/);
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
