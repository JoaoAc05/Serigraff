# Serigraff Uniformes

Site institucional para uma empresa de serigrafia e malharia de Marcelândia, Mato Grosso. O visitante pode explorar trabalhos realizados, simular um uniforme com a própria marca e pedir um orçamento pelo WhatsApp.

[Visitar o site](https://joaoac05.github.io/Serigraff/) · [Testar o simulador](https://joaoac05.github.io/Serigraff/#modelos) · [Explorar o portfólio](https://joaoac05.github.io/Serigraff/portfolio.html) · [Consultar o manual de identidade visual](dist/Docs/Serigraff_Manual_Identidade_Visual.pdf)

[![Página inicial da Serigraff com a camiseta personalizada em destaque](dist/Docs/inicio.png)](https://joaoac05.github.io/Serigraff/)

## O desafio

Uma turma que procura inspiração para a camiseta de formatura chega ao site com uma necessidade diferente da empresa que já tem uma logomarca pronta. O projeto oferece dois caminhos para iniciar a conversa com a Serigraff.

- **Partir de uma referência.** A galeria permite ampliar uma arte e levar o nome do trabalho e o link da publicação para a mensagem de orçamento.
- **Criar uma prévia.** No simulador 2D, o visitante escolhe as cores, adiciona texto ou uma imagem e confere frente e costas antes de baixar a composição em PNG.

A negociação acontece pelo WhatsApp. O link prepara a mensagem de texto. Para incluir a imagem, o visitante pode usar o compartilhamento do aparelho, quando disponível, ou anexar a prévia salva.

## Decisões de design e desenvolvimento

| Decisão | Aplicação no projeto |
| --- | --- |
| Produto em primeiro plano | A camiseta 3D acompanha a rolagem na abertura. Os carretéis e o símbolo da empresa aparecem nas seções seguintes. |
| Identidade visual | O S multicolorido identifica a marca. O azul destaca ações e a Manrope organiza títulos e descrições. |
| Interação no celular | A navegação se recolhe e mantém o orçamento acessível no cabeçalho. O simulador permite alternar entre frente e costas. |
| Processamento local | A imagem enviada ao simulador é composta no navegador com Canvas 2D. A personalização dispensa um servidor de upload. |
| Carregamento das cenas | Os carretéis e o S são ativados sob demanda. Imagens estáticas preservam a apresentação quando o WebGL falha. |

## Tecnologias

**HTML, CSS e JavaScript** compõem as páginas e as interações. **Three.js e WebGL** renderizam as cenas 3D. **Canvas 2D** gera a prévia personalizada. A publicação usa **GitHub Actions e GitHub Pages**, com scripts em **Python** para configurar e verificar os metadados.

## Executar localmente

Com Python 3 instalado, execute na raiz do repositório. O site dispensa compilação.

```bash
python -m http.server 8000 --directory dist
```

Abra [localhost:8000](http://localhost:8000/). Para verificar as páginas, os recursos locais, os metadados e o sitemap, execute em outro terminal.

```bash
python scripts/verify_project.py
```

<details>
<summary>Estrutura e publicação</summary>

| Caminho | Responsabilidade |
| --- | --- |
| `dist/index.html` e `dist/portfolio.html` | Página inicial e galeria de trabalhos |
| `dist/styles.css` | Identidade visual e layouts responsivos |
| `dist/app.js` e `dist/nav.js` | Simulador, navegação e contato |
| `dist/hero.js`, `dist/jersey.js`, `dist/atelier.js` e `dist/motion.js` | Cenas 3D e movimento |
| `dist/gallery.js` | Ampliação das artes e orçamento por referência |
| `dist/Docs/` | Manual da identidade digital e captura da página inicial |
| `scripts/` | Configuração de SEO e verificações do projeto |

O [fluxo de publicação](.github/workflows/pages.yml) usa a URL do GitHub Pages para configurar o SEO, verifica os arquivos e publica o conteúdo de `dist/`. Consulte as [instruções de SEO](INSTRUCOES-SEO.md) para ajustes de domínio.

</details>

## Créditos e uso dos ativos

- **Desenvolvimento** — [João Alves Cordeiro](https://github.com/JoaoAc05).
- **Marca e trabalhos apresentados** — [Serigraff Uniformes](https://www.instagram.com/serigraff_impressoes/).
- **Manrope** — [SIL Open Font License](dist/assets/fonts/OFL.txt).
- **Three.js** — [licença da biblioteca](dist/assets/3d/LICENSE).

> **Modelo 3D da camiseta** — O arquivo incorporado em `dist/assets/3d/model.js` deriva de [shirt_baked.glb](https://github.com/adrianhajdin/project_threejs_ai/blob/main/client/public/shirt_baked.glb). A autorização para uso comercial e redistribuição desse modelo permanece sem confirmação. Para uma versão comercial, obtenha autorização ou substitua o ativo por um modelo com licença adequada.
