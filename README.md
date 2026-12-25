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

## Versão 9
atelier.js constrói carretéis e uma interpretação vetorial em relevo do S da Serigraff. As duas cenas são carregadas sob demanda, com controle por arraste e setas. Sem WebGL, as seções preservam o conteúdo e exibem o símbolo estático. A pendência de licença do modelo da camiseta de abertura permanece.
gallery.js amplia as artes em uma janela de diálogo e monta o pedido a partir do nome e do link da publicação. Use data-kind="kit", "sport" ou "long" nos artigos da galeria. As artes existentes mostram frente e costas em uma única imagem. Confirme com a Serigraff o fluxo de aprovação, as opções de produto e as artes antes de publicar.

## Versão 11
As três cenas 3D acompanham a rolagem no desktop e no celular, independentemente das preferências do sistema e das escolhas salvas em versões anteriores.
