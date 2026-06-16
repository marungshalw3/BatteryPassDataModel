# Gap Analysis Tool — Plan

> Status: **APPROVED — building**
>
> **Decisions:** (1) catalog from Excel; (2) status = **Available / Partial /
> Missing / N/A**; (3) battery category **EV default, selectable**;
> (4) persistence = **localStorage + JSON export** now (DB-backed later — keep the
> export shape DB-friendly); (5) report exports = **Print/PDF + CSV + JSON**;
> (6) location = `BatteryPass/`.

## Goal

A page to record, for each battery-passport attribute, the **available data**
and its **source**, then generate a **coverage report** of availability against
**required / static / dynamic** (and access tier) — per aspect and overall.

---

## Data source (grounded)

The DPP Excel longlist is the authoritative requirements catalog. For `v1.3`
(`docs/1.3/…_v1.3.xlsx`) it has **100 attributes**, each carrying the metadata we
need — confirmed:

| Metadata | Values (v1.3) |
|---|---|
| **Mandatory** (EV) | `x` 73, `(x)` 6 conditional, `o` 11 voluntary, n/a 10 |
| **Static / Dynamic** | Static 78, Dynamic 22 |
| **Access tier** | Public 64, Legitimate interest 27, +Commission 5, Notified bodies 4 |
| also | category→aspect, sub-category, unit, data format, regulation ref, definition |

> The SAMM schema does **not** carry static/dynamic or access — so the gap
> analysis is driven by the **Excel catalog**, not the composed schema.

---

## Components

### 1. Field-catalog extractor — `make-field-catalog.sh <version>`
Python/openpyxl (consistent with the other `make-*.sh`). Reads
`docs/<version>/*.xlsx` → `field-catalog<version>.json`:

```jsonc
[{
  "id": 12,
  "aspect": "Performance and durability",
  "subCategory": "...",
  "name": "Round trip energy efficiency",
  "dataFormat": "Decimal", "unit": "%",
  "mandatory": { "EV": "x", "LMT": "x", "OtherIndustrial": "o", "Stationary": "o" },
  "behaviour": "Dynamic",          // Static | Dynamic
  "access": "Public",
  "regulationRef": "Art. ...", "definition": "..."
}]
```

### 2. Gap-analysis page — `gap-analysis.html` (self-contained)
- Loads `field-catalog<version>.json` (version selectable; file-picker fallback).
- Table grouped by aspect. Per attribute row:
  - **Read-only:** name (+definition tooltip), Required badge, Static/Dynamic
    badge, Access badge, unit/format.
  - **Editable:** `Available data` (text), `Source` (text),
    `Status` (Available / Partial / Missing / N/A).
- Filters: aspect, required vs optional, static/dynamic, access, status, search.
- **Autosave** to `localStorage` (per version); **Import/Export** entries as
  `gap-data<version>.json` so work is shareable, committable, resumable.

### 3. Report
- Summary cards: overall **availability %**.
- Breakdowns (count + %): availability by **required vs optional**,
  **static vs dynamic**, **access tier**, and **per aspect**.
- A focused **"required & missing"** gap list (the critical gaps).
- Export: print / PDF, plus CSV + JSON.

---

## Semantics

- **Status**: default derived — `Available data` filled ⇒ Available, else Missing
  — user can override to Partial / N/A.
- **Coverage %** = Available / (total − N/A), reported overall and per cut.
- **Battery category**: default **EV**; selectable (LMT / Other Industrial /
  Stationary) to recompute the required set from the mandatory flags.

---

## Out of scope (v1)

- Server / multi-user backend (use localStorage + JSON file export instead).
- Auto-detecting availability from a live system (manual entry for now).
- Editing the catalog in-page (it's derived from the Excel).

---

## Open decisions (need approval)

1. **Catalog source** — Excel longlist (recommended). OK?
2. **Status model** — explicit dropdown (Available / Partial / Missing / N/A) vs
   simple filled/empty.
3. **Battery category** — EV default + selectable, or EV only.
4. **Persistence** — localStorage + JSON export (recommended); optionally commit a
   seed `gap-data<version>.json` in the repo.
5. **Location** — `BatteryPass/` (`gap-analysis.html` + `make-field-catalog.sh`),
   alongside the other tools. OK?
