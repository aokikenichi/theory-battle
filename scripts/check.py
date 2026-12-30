"""Verify the original archive in memory, independent of rerun timings."""
import json,sys,zipfile,hashlib
from pathlib import Path
z=Path(sys.argv[1])
with zipfile.ZipFile(z) as a:
 assert a.testzip() is None
 base='TB_Step3B/'
 m=json.loads(a.read(base+'manifest.json'))
 assert set(a.namelist())=={base+'manifest.json'}|{base+f['path'] for f in m['files']}
 for f in m['files']:
  b=a.read(base+f['path'])
  assert len(b)==f['bytes'] and hashlib.sha256(b).hexdigest()==f['sha256']
 print(hashlib.sha256(z.read_bytes()).hexdigest(),len(m['files']),'OK')
