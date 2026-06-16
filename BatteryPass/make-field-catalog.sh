#!/usr/bin/env bash
#
# make-field-catalog.sh — extract the attribute catalog from the DPP Excel
# longlist into field-catalog<version>.json, for the gap-analysis page.
#
# Each attribute carries the metadata the gap report needs: required (mandatory
# per battery category), static-vs-dynamic behaviour, access tier, aspect,
# unit, data format, regulation reference and definition.
#
# Usage:
#   ./make-field-catalog.sh <version> [OUTPUT]
#     <version>  1.1 | 1.2 | 1.3  (matched against docs/<version>/*.xlsx)
#     OUTPUT     default: ./field-catalog<version>.json
#
set -uo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
VER="${1:?usage: ./make-field-catalog.sh <version e.g. 1.3> [output]}"
OUT="${2:-$SCRIPT_DIR/field-catalog${VER}.json}"

python3 - "$REPO_ROOT" "$VER" "$OUT" <<'PY'
import json, sys, os, glob, re, warnings
warnings.filterwarnings("ignore")
import openpyxl

repo, ver, out = sys.argv[1], sys.argv[2], sys.argv[3]

# Locate the longlist workbook for this version.
cands = glob.glob(os.path.join(repo, 'docs', ver, '*.xlsx')) + \
        glob.glob(os.path.join(repo, 'docs', ver + '*', '*.xlsx'))
xlsx = next((c for c in cands if 'attribute' in os.path.basename(c).lower()), cands[0] if cands else None)
if not xlsx:
    print(f"ERROR: no Excel found under docs/{ver}/", file=sys.stderr); sys.exit(1)

wb = openpyxl.load_workbook(xlsx, read_only=True, data_only=True)
sheet = next((s for s in wb.sheetnames if 'longlist' in s.lower()), None)
if not sheet:
    print(f"ERROR: no 'longlist' sheet in {xlsx}", file=sys.stderr); sys.exit(1)
ws = wb[sheet]
rows = list(ws.iter_rows(values_only=True))

def norm(v): return str(v).replace('\n', ' ').strip() if v is not None else ''

# Find the header row (has 'Attribute' and 'Attribute category') and map columns.
def classify(h):
    n = h.lower()
    if n == '#': return 'index'
    if n == 'attribute': return 'name'
    if n.startswith('attribute category'): return 'category'
    if n.startswith('attribute sub-category'): return 'subCategory'
    if n == 'ev': return 'EV'
    if n == 'lmt': return 'LMT'
    if n.startswith('other industrial'): return 'OtherIndustrial'
    if n.startswith('stationary'): return 'Stationary'
    if n.startswith('data format'): return 'dataFormat'
    if n.startswith('unit of attribute'): return 'unit'
    if n.startswith('access rights'): return 'access'
    if n.startswith('data behavioural'): return 'behaviour'
    if n.startswith('regulation reference'): return 'regulationRef'
    if 'definition' in n: return 'definition'
    return None

hdr, cols = None, {}
for i, r in enumerate(rows[:30]):
    m = {}
    for j, c in enumerate(r):
        role = classify(norm(c)) if c is not None and norm(c) else None
        if role and role not in m: m[role] = j
    if 'name' in m and 'category' in m:
        hdr, cols = i, m; break
if hdr is None:
    print("ERROR: header row not found", file=sys.stderr); sys.exit(1)

def get(r, role):
    j = cols.get(role)
    return norm(r[j]) if j is not None and j < len(r) else ''

cats = ['EV', 'LMT', 'OtherIndustrial', 'Stationary']
catalog, last_cat, last_sub, n = [], '', '', 0
for r in rows[hdr+1:]:
    name = get(r, 'name')
    if not name or not re.search('[a-zA-Z]', name): continue
    cat = get(r, 'category') or last_cat
    sub = get(r, 'subCategory') or last_sub
    if get(r, 'category'): last_cat, last_sub = get(r, 'category'), ''
    if get(r, 'subCategory'): last_sub = get(r, 'subCategory')
    if not cat: continue
    n += 1
    mandatory = {c: get(r, c) for c in cats}
    idx = get(r, 'index')
    catalog.append({
        "id": int(idx) if idx.isdigit() else n,
        "aspect": cat,
        "subCategory": sub,
        "name": name,
        "dataFormat": get(r, 'dataFormat'),
        "unit": get(r, 'unit'),
        "mandatory": mandatory,            # x = mandatory, (x) = conditional, o = voluntary
        "behaviour": get(r, 'behaviour'),  # Static | Dynamic
        "access": get(r, 'access'),
        "regulationRef": get(r, 'regulationRef'),
        "definition": get(r, 'definition'),
    })

doc = {
    "version": ver,
    "source": os.path.relpath(xlsx, repo),
    "count": len(catalog),
    "attributes": catalog,
}
with open(out, 'w', encoding='utf-8') as fh:
    json.dump(doc, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

from collections import Counter
beh = Counter(a['behaviour'] or '—' for a in catalog)
ev = Counter(a['mandatory']['EV'] or '—' for a in catalog)
print(f"Wrote {out}")
print(f"  {len(catalog)} attributes from {os.path.relpath(xlsx, repo)}")
print(f"  behaviour: {dict(beh)}")
print(f"  EV mandatory: {dict(ev)}")
PY
