"""Rebuild the extract in memory from two pinned Zenodo tables. Pass their folder."""
from pathlib import Path
import hashlib, sys, json
def table(name, digest):
    data = (Path(sys.argv[1]) / name).read_bytes()
    assert hashlib.sha256(data).hexdigest() == digest
    return [row.split() for row in data.decode('latin1').splitlines() if row.strip()]

refs = table("SPARC_Lelli2016c.mrt", "5aa0501f6b0d881fa579030e315e7b5b6ef561a5bd3a07472f9929c7e5728243")
mass = table("MassModels_Lelli2016c.mrt", "9108994b12cc401b94a1768beca61c53ec354779385c9c9cc571049f3043244c")
obs = json.loads(Path('src/episodes/battles/tb-002/data/observations.json').read_text())
for key, source in obs.items():
    rows = [list(map(float, row[2:8])) for row in mass if row[0] == key]
    assert rows == source['rows'] and all(row[2] > 0 for row in rows)
    assert [row[-1] for row in refs if row[0] == key] == [source['ref']]
    print(key, len(rows), source['ref'])
assert len(obs) == 5 and sum(len(g['rows']) for g in obs.values()) == 177
