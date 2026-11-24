"""Archive episode source responses without modifying supplied inputs."""
import concurrent.futures
import datetime
import hashlib
import json
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'assets' / 'sources' / 'originals'
SOURCES = {
    'reuters-euronext.html': 'https://live.euronext.com/en/financial-news/tech-leads-global-stocks-rout-treasury-yields-fall',
    'fed-minutes.html': 'https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm',
    'fed-minutes.pdf': 'https://www.federalreserve.gov/monetarypolicy/files/fomcminutes20261028.pdf',
    'coindesk-liquidations.html': 'https://www.coindesk.com/markets/2026/11/20/bitcoin-plunges-below-usd59-000-as-rush-to-cash-puts-new-bear-market-lows-back-in-play',
    'wgc-gold-liquidity.html': 'https://www.gold.org/goldhub/research/gold-prices-swing-as-markets-sell-off',
    'imf-ai-risks.html': 'https://www.imf.org/en/blogs/articles/2026/10/12/global-financial-markets-face-rising-risks-from-ai-bond-yields-and-cyberattacks',
}

def acquire(item):
    name, url = item
    entry = {'file': 'assets/sources/originals/' + name, 'url': url,
             'retrievedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(),
             'usage': 'Editorial evidence archive; no stock-photo reuse license inferred.'}
    try:
        request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(request, timeout=35) as response:
            data = response.read()
            entry.update(httpStatus=response.status, finalUrl=response.url,
                         contentType=response.headers.get('Content-Type'))
        if name.endswith('.pdf') and not data.startswith(b'%PDF'):
            raise ValueError('Response is not a PDF')
        (DEST / name).write_bytes(data)
        entry.update(status='downloaded_pending_content_review', bytes=len(data),
                     sha256=hashlib.sha256(data).hexdigest())
    except Exception as error:
        entry.update(status='manual_required', error=str(error))
    return entry

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        result = list(pool.map(acquire, SOURCES.items()))
    (DEST.parent / 'provenance.json').write_text(json.dumps(result, indent=2), encoding='utf-8')
    print(json.dumps(result, indent=2))
