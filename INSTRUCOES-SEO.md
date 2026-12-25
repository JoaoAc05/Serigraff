# SEO da Serigraff
O HTML de demonstração avulso permanece com noindex. Publique apenas dist pelo fluxo do repositório. Os arquivos do ZIP usam https://joaoac05.github.io/Serigraff/ como exemplo local. O workflow troca a base antes de publicar e respeita o caminho do repositório.

Para preparar manualmente uma hospedagem diferente, execute na raiz com a URL pública real, incluindo a subpasta quando houver.

```sh
python scripts/configure_seo.py https://exemplo.com/Serigraff/
python scripts/verify_project.py
```

O script atualiza os links canônicos, as URLs Open Graph, os dados estruturados LocalBusiness e CollectionPage, o robots.txt e o sitemap.xml. Os títulos e descrições ficam em cada HTML. Revise o endereço e a marca antes da publicação. Se mudar o domínio, execute novamente o fluxo.

Depois da publicação, verifique a propriedade da URL no Google Search Console, envie o sitemap.xml do site e inspecione a página inicial e portfolio.html. Em sites com subpasta, o robots.txt efetivo é o da raiz do domínio. Confira se as regras da raiz permitem a leitura do projeto.
