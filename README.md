# Serigraff Uniformes
Site estático em português com portfólio, simulador 2D e camiseta 3D. A prévia mantém a logomarca no dispositivo até o compartilhamento. O link do WhatsApp preenche texto. Arquivos podem ser compartilhados pelo menu do aparelho ou anexados manualmente.

## Estrutura
- dist/index.html e dist/portfolio.html são as páginas públicas.
- dist/styles.css, app.js e nav.js contêm a interface, as regras de personalização e o contato.
- dist/hero.js e jersey.js controlam a camiseta 3D.
- dist/assets contém fontes, imagens, portfólio, prévias e o modelo.
- scripts configura os endereços de SEO e verifica os arquivos.
- .github/workflows/pages.yml publica somente dist na raiz do site.

## Teste
Abra dist/index.html. Para testar por HTTP, execute na raiz do projeto `python -m http.server 8000 --directory dist` e abra http://localhost:8000/. Não há dependências de compilação.

## Antes de publicar
Confirme o telefone em nav.js e o link escolar em index.html, o endereço, horários, materiais, artes e direitos de uso com a empresa. O modelo incorporado em assets/3d/model.js vem de https://github.com/adrianhajdin/project_threejs_ai/blob/main/client/public/shirt_baked.glb . A licença comercial e de redistribuição permanece sem confirmação. Obtenha autorização ou substitua o ativo antes de publicar. Para uma edição sem esse ativo, remova a referência a model.js do HTML e o arquivo da pasta publicada. A abertura usa a imagem de reserva em caso de falha.

## GitHub Pages
1. Extraia o ZIP. Coloque as pastas dist, scripts e .github diretamente na raiz do repositório, junto dos arquivos de documentação. Preserve a pasta oculta .github.
2. Em Settings → Pages, escolha GitHub Actions.
3. Envie a versão aprovada à branch main ou execute o fluxo manualmente em Actions. A etapa de SEO utiliza a URL fornecida pelo Pages.
4. Após o deploy, confira o link do site, navegação, compartilhamento e sitemap. Consulte INSTRUCOES-SEO.md.
