"""Release-boundary checks against a disposable copy of canonical source."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

ROOT=Path(__file__).resolve().parents[1]
class ReleaseChecks(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root=Path(self.tmp.name)/'source'
        shutil.copytree(ROOT,self.root,ignore=shutil.ignore_patterns('.git','__pycache__','*.xpi','*.zip','*.bundle'))
    def run_build(self,*args,ok=True):
        p=subprocess.run([sys.executable,'build.py',*args],cwd=self.root,capture_output=True,text=True)
        self.assertEqual(p.returncode==0,ok,p.stdout+p.stderr)
        return p
    def test_timestamp_independence(self):
        self.run_build('--output','one.xpi'); os.utime(self.root/'runtime.js',(1700000000,1700000000))
        self.run_build('--output','two.xpi')
        self.assertEqual((self.root/'one.xpi').read_bytes(),(self.root/'two.xpi').read_bytes())
    def test_reject_altered_payload(self):
        self.run_build('--output','one.xpi')
        with ZipFile(self.root/'one.xpi') as source, ZipFile(self.root/'changed.xpi','w') as dest:
            for n in source.namelist(): dest.writestr(n,source.read(n)+(b'\n// different payload' if n=='runtime.js' else b''))
        self.assertIn('Source correspondence failed',self.run_build('--check','changed.xpi',ok=False).stderr)
    def test_reject_version_drift(self):
        f=self.root/'manifest.json'; m=json.loads(f.read_text()); m['version']='9.9.9'; f.write_text(json.dumps(m))
        self.assertIn('Version mismatch',self.run_build('--output','changed.xpi',ok=False).stderr)
    def test_reject_missing_reference(self):
        f=self.root/'bootstrap.js'; f.write_text(f.read_text().replace("rootURI+'core.js'","rootURI+'absent.js'"))
        self.assertIn('Missing resource',self.run_build('--output','changed.xpi',ok=False).stderr)
    def test_check_canonical_package(self):
        self.run_build('--output','one.xpi');self.run_build('--check','one.xpi')
        with ZipFile(self.root/'one.xpi') as z:
            self.assertEqual(z.testzip(),None)
            self.assertTrue(all(z.read(n)==(self.root/n).read_bytes() for n in z.namelist()))
if __name__=='__main__': unittest.main()
