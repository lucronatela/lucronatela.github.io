# Download oficial

O site aponta para https://github.com/pellegriny2020/LUCRO-NA-TELA-ATUALIZACOES/releases/latest/download/Lucro-na-Tela.apk.

Cada publicação oficial precisa incluir o arquivo fixo Lucro-na-Tela.apk, com os mesmos bytes do APK versionado e assinatura permanente. O empacotador da fonte oficial aprovada produz ambos automaticamente. Prévias e testes ficam em outro repositório/canal e nunca devem ser marcados como latest neste canal público.

JavaScript é usado somente para atualizar o texto opcional da versão. O download não depende da API, do script de notificação, de cookies ou de sucesso do aviso ao ADM. Em falta de rede na API, o link nativo continua seguindo a última Release oficial. A integração de notificação aceita os aliases antigo/canônico e os dois formatos de link, sem alterar a navegação ou contar download como instalação.

Verificação local: node --test tests/*.test.cjs. Os testes usam fetch simulado e não enviam eventos fictícios ao servidor real.
