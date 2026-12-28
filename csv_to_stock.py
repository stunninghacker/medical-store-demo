#!/usr/bin/env python3
"""
Weekly Stock CSV -> data.js Converter
Usage:
    python csv_to_stock.py sample_stock.csv

Reads a store's weekly CSV (sent on WhatsApp), flags potential restricted/
narcotic keywords for manual review, auto-assigns stock status from Quantity,
and prints a clean JS array you can paste into `data.js`.
"""

import csv
import json
import sys
from pathlib import Path

# Basic screening list — always double-check manually with store owner / pharmacist
REVIEW_KEYWORDS = {
    "ketamine", "alprazolam", "clonazepam", "diazepam", "lorazepam",
    "morphine", "fentanyl", "codeine", "tramadol", "buprenorphine",
    "zolpidem", "nitrazepam", "phenobarbital", "secobarbital"
}


def to_float(val, default=0.0):
    try:
        return round(float(str(val).replace("₹", "").replace(",", "").strip()), 2)
    except ValueError:
        return default


def to_int(val, default=0):
    try:
        return max(0, int(float(str(val).replace(",", "").strip())))
    except ValueError:
        return default


def pick(row, *keys, default=""):
    lower = {k.strip().lower(): (v or "").strip() for k, v in row.items() if k}
    for key in keys:
        if key.lower() in lower and lower[key.lower()] != "":
            return lower[key.lower()]
    return default


def infer_status(qty, explicit=""):
    e = explicit.strip().lower()
    if e in {"in_stock", "available", "yes"}:
        return "in_stock"
    if e in {"low_stock", "low"}:
        return "low_stock"
    if e in {"out_of_stock", "out", "no", "na"}:
        return "out_of_stock"
    if qty <= 0:
        return "out_of_stock"
    if qty <= 10:
        return "low_stock"
    return "in_stock"


def main():
    if len(sys.argv) < 2:
        print("Usage: python csv_to_stock.py <path-to-stock.csv>", file=sys.stderr)
        sys.exit(1)

    csv_path = Path(sys.argv[1])
    if not csv_path.exists():
        print(f"File not found: {csv_path}", file=sys.stderr)
        sys.exit(1)

    items = []
    warnings = []

    with csv_path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader, start=2):
            name = pick(row, "Medicine Name", "Medicine", "Brand", "Name")
            if not name:
                continue
            generic = pick(row, "Generic/Salt", "Generic", "Salt", "Composition")
            combined = f"{name} {generic}".lower()
            for kw in REVIEW_KEYWORDS:
                if kw in combined:
                    warnings.append(f"Line {idx}: '{name}' matched review keyword '{kw}' — verify before publishing!")

            manufacturer = pick(row, "Manufacturer", "Company", "Mfg", default="-")
            category = pick(row, "Category", "Type", default="General")
            pack = pick(row, "Pack", "Packing", "Unit", default="-")
            qty = to_int(pick(row, "Quantity", "Qty", "Stock", default="0"))
            status = infer_status(qty, pick(row, "Status"))
            mrp = to_float(pick(row, "MRP"))
            ptr = to_float(pick(row, "PTR", "Purchase Price", "Buy Price"), default=mrp)
            ptc = to_float(pick(row, "PTC", "Sale Price", "Selling Price"), default=mrp)

            items.append({
                "name": name,
                "generic": generic,
                "manufacturer": manufacturer,
                "category": category,
                "pack": pack,
                "qty": qty,
                "status": status,
                "mrp": mrp,
                "ptr": ptr,
                "ptc": ptc,
            })

    if warnings:
        print("=== MANUAL REVIEW WARNINGS ===", file=sys.stderr)
        for w in warnings:
            print(" ! " + w, file=sys.stderr)
        print("==============================\n", file=sys.stderr)

    print(f"// Converted {len(items)} items from {csv_path.name}")
    print("stock: " + json.dumps(items, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
