"""Build and validate the distributable, including Zotero-specific manifest gates."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
FILES = ('manifest.json', 'bootstrap.js', 'core.js', 'runtime.js', 'integration.js', 'preferences.xhtml', 'preferences.js', 'preferences.css', 'icons/parentify.svg', 'icons/menu.svg', *(f'icons/parentify-{n}.png' for n in (16,24,32,48,64,96,128)))

def check(path):
    with ZipFile(path) as z:
        if sorted(z.namelist()) != sorted(FILES):
            raise ValueError('Unexpected archive layout or duplicate entries')
        if z.testzip() is not None:
            raise ValueError('CRC check failed')
        m = json.loads(z.read('manifest.json').decode('utf-8'))
        if m.get('manifest_version') != 2 or not m.get('name') or not m.get('version'):
            raise ValueError('Invalid manifest header')
        a = m.get('applications', {}).get('zotero', {})
        # Zotero 10.0.10 app/scripts/fetch_xulrunner requires these properties.
        for k in ('id', 'update_url', 'strict_max_version'):
            if not a.get(k):
                raise ValueError(f'applications.zotero.{k} not provided')
        u = urlsplit(a['update_url'])
        if u.scheme != 'https' or not u.hostname:
            raise ValueError('Update URL must be an absolute HTTPS URL')
        if a['id'] != 'parent-builder@harmoni.local':
            raise ValueError('Plugin identity changed')
        if a.get('strict_min_version') != '10.0.10' or a['strict_max_version'] != '10.0.*':
            raise ValueError('Unexpected target version range')
        # The build currently has no hosted automatic update channel.
        if u.hostname != 'parent-builder.invalid':
            raise ValueError('Unapproved update channel')
        for v in m.get('icons', {}).values():
            if v not in z.namelist(): raise ValueError('Missing manifest icon')
        for f in FILES:
            if not z.read(f):
                raise ValueError(f'Empty entry {f}')
        return m

def main():
    p = argparse.ArgumentParser()
    p.add_argument('--check', type=Path)
    p.add_argument('--output', type=Path)
    args = p.parse_args()
    if args.check:
        path = args.check
    else:
        m = json.loads((ROOT/'manifest.json').read_text())
        path = args.output or ROOT / f"parentify-{m['version']}.xpi"
        with ZipFile(path, 'w', ZIP_DEFLATED) as z:
            for f in FILES:
                z.write(ROOT/f, f)
    try:
        m = check(path)
    except (ValueError, OSError) as e:
        p.exit(1, f'FAIL {path.name}: {e}\n')
    print(f'PASS {path.name}: {m["version"]}; required manifest properties, target range, HTTPS update URL, archive layout and CRC')

if __name__ == '__main__':
    main()
