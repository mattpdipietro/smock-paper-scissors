# normalize_decor.py
import pathlib, re, sys

for p in pathlib.Path(sys.argv[1]).glob("*.svg"):
    s = p.read_text(encoding="utf-8")
    s = re.sub(r'<\?xml[^>]*\?>\s*', '', s)                      # drop XML prolog
    s = re.sub(r'(fill|stroke)="(?!none)[^"]*"', r'\1="currentColor"', s)
    # Drop the root width/height so CSS controls size; keep viewBox.
    s = re.sub(r'(<svg\b[^>]*?)\s(width|height)="[^"]*"', r'\1', s)
    p.write_text(s, encoding="utf-8")
    if 'style="' in s and 'fill' in s:
        print(f"check inline style fills manually: {p.name}")
    print(f"normalized {p.name}")