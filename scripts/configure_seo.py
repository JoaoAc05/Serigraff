from pathlib import Path
import sys,json,re,html
from urllib.parse import urlparse
D=Path(__file__).resolve().parents[1]/'dist'
base=sys.argv[1].rstrip('/')+'/'
assert urlparse(base).scheme=='https' and urlparse(base).hostname
urls=[]
for f in ('index.html','portfolio.html'):
 p=D/f
 home=f=='index.html'
 url=base if home else base+f
 urls.append(url)
 data={"@context":"https://schema.org","@type":"LocalBusiness","name":"Serigraff Uniformes","address":{"@type":"PostalAddress","streetAddress":"Rua Domingos Martins, 1506","addressLocality":"Marcelândia","addressRegion":"MT","addressCountry":"BR"},"url":base,"image":base+'assets/logo.jpg',"sameAs":["https://www.instagram.com/serigraff_impressoes/","https://www.facebook.com/serigraff.impressoes"]} if home else {"@context":"https://schema.org","@type":"CollectionPage","name":"Portfólio Serigraff","url":url}
 a=html.escape(url)
 img=html.escape(base+'assets/portfolio/CuiQM9XMxCE.jpg')
 tags=f'<link rel="canonical" href="{a}"><meta property="og:url" content="{a}"><meta property="og:image" content="{img}"><script type="application/ld+json">{json.dumps(data,ensure_ascii=False)}</script>'
 p.write_text(re.sub('<!--SEO-->.*?<!--/SEO-->',lambda m:'<!--SEO-->'+tags+'<!--/SEO-->',p.read_text(encoding='utf8'),flags=re.S),encoding='utf8')
(D/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
(D/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+html.escape(url)+'</loc></url>' for url in urls)+'</urlset>')
