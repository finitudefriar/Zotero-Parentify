"""Build and validate the distributable, including Zotero-specific manifest gates."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import re
import hashlib
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
FILES = ('manifest.json', 'bootstrap.js', 'core.js', 'runtime.js', 'integration.js', 'preferences.xhtml', 'preferences.js', 'preferences.css', 'icons/parentify.svg', 'icons/menu.svg', *(f'icons/parentify-{n}.png' for n in (16,24,32,48,64,96,128)))

def version_check(m, payload):
    version = m['version']
    if not re.fullmatch(r'\d+\.\d+\.\d+', version):
        raise ValueError('Invalid release version')
    for name in ('bootstrap.js', 'integration.js'):
        versions = set(re.findall(r'Parentify (\d+\.\d+\.\d+)', payload[name].decode()))
        if versions != {version}: raise ValueError(f'Version mismatch: {name}')
    text = payload['preferences.xhtml'].decode()
    if f'Version {version}</description>' not in text: raise ValueError('Version mismatch: preferences.xhtml')
    ET.fromstring(payload['preferences.xhtml'])
    for name in ('bootstrap.js', 'integration.js'):
        for ref in re.findall(r"rootURI\s*\+\s*'([^']+)'", payload[name].decode()):
            if ref not in payload: raise ValueError(f'Missing resource {ref} referenced by {name}')
    for name in ('icons/menu.svg', 'icons/parentify.svg'):
        ET.fromstring(payload[name])
    for name in ('README.md', 'CHANGELOG.md', 'DEVELOPMENT.md', 'VERIFICATION.md', 'IER.md'):
        if version not in (ROOT/name).read_text(encoding='utf-8').splitlines()[0]:
            raise ValueError(f'Current version missing from heading: {name}')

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
        payload = {f: z.read(f) for f in FILES}
        for f, data in payload.items():
            if not data: raise ValueError(f'Empty entry {f}')
            if data != (ROOT/f).read_bytes(): raise ValueError(f'Source correspondence failed: {f}')
        version_check(m, payload)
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
        with ZipFile(path, 'w', ZIP_DEFLATED, compresslevel=9) as z:
            for f in sorted(FILES):
                info = ZipInfo(f, (1980,1,1,0,0,0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, (ROOT/f).read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
    try:
        m = check(path)
    except (ValueError, OSError, ET.ParseError) as e:
        p.exit(1, f'FAIL {path.name}: {e}\n')
    print(f'PASS {path.name}: {m["version"]}; required manifest properties, target range, HTTPS update URL, archive layout, CRC, source correspondence, version sync; SHA-256 {hashlib.sha256(path.read_bytes()).hexdigest()}')

if __name__ == '__main__':
    main()
