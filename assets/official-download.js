/* O APK usa um link estável na própria página; a API só atualiza o texto da versão. */
(function () {
  'use strict';
  const repo = 'pellegriny2020/LUCRO-NA-TELA-ATUALIZACOES';
  async function atualizarVersao() {
    try {
      const response = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
        cache: 'no-store', headers: {Accept: 'application/vnd.github+json'}
      });
      if (!response.ok) return;
      const release = await response.json();
      if (release.draft || release.prerelease || !/^v[0-9]+$/.test(release.tag_name)) return;
      const code = Number(release.tag_name.slice(1));
      if (!Number.isSafeInteger(code) || code < 1084) return;
      const expected = 'https://github.com/' + repo + '/releases/download/' + release.tag_name + '/Lucro-na-Tela.apk';
      if (!(release.assets || []).some(a => a.name === 'Lucro-na-Tela.apk' && a.state === 'uploaded' && a.browser_download_url === expected)) return;
      const version = String(release.name || '').match(/\b(\d+\.\d+\.\d+)\b/);
      if (!version) return;
      document.querySelectorAll('main[data-page="download"] p').forEach(el => {
        if (/^(?:Versão|Version|Versión|Versione)\s+\d+\.\d+\.\d+\b/.test(el.textContent.trim())) {
          el.textContent = el.textContent.replace(/\b\d+\.\d+\.\d+\b/, version[1]);
        }
      });
    } catch (_) { /* Sem API, o link estável continua baixando a versão oficial mais recente. */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atualizarVersao, {once: true});
  else void atualizarVersao();
})();
