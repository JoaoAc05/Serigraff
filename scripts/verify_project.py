from pathlib import Path
from html.parser import HTMLParser
import re,json,xml.etree.ElementTree as ET
d=Path(__file__).resolve().parents[1]/'dist'
class Check(HTMLParser):
 def handle_starttag(self,tag,attrs):
  for k,v in attrs:
   if k in ('src','href') and not v.startswith(('data:','https:','#')):
    assert (d/v.split('#')[0]).is_file(),v
for p in d.glob('*.html'):
 s=p.read_text(encoding='utf8')
 Check().feed(s)
 assert s.count('<h1>')==1 and 'rel="canonical"' in s and 'noindex' not in s
 json.loads(re.search('<script type="application/ld\\+json">(.*?)</script>',s)[1])
for f in re.findall(r'url\((.*?)\)',(d/'styles.css').read_text(encoding='utf8')):assert (d/f).is_file(),f
assert len(ET.parse(d/'sitemap.xml').getroot())==2
print('HTML, metadados, recursos e sitemap verificados.')
