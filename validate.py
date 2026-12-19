"""Check static internal links and essential migration details."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json
D = Path(__file__).resolve().parent / 'dist'
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.refs = []
    def handle_starttag(self, tag, attrs):
        self.refs += [v for k, v in attrs if k in ('href','src') and v and v.startswith('/') and not v.startswith('//')]
errors = []
for p in D.rglob('*.html'):
    a = Parser(); a.feed(p.read_text(encoding='utf-8'))
    for u in a.refs:
        dest = D / urlsplit(u).path.lstrip('/')
        if not (dest.is_file() or (dest / 'index.html').is_file()):
            errors.append(f'{p.relative_to(D)}: {u}')
assert not errors, '\n'.join(errors)
assert json.loads((D.parent/'firebase.json').read_text())['hosting']['public'] == 'dist'
print(f'Validated {len(list(D.rglob("*.html")))} HTML pages and internal links.')
