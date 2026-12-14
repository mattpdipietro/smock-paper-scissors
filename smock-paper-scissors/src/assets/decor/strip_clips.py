# strip_clips.py
import pathlib, re, shutil, sys

src = pathlib.Path(sys.argv[1])
dst = pathlib.Path(sys.argv[2])
dst.mkdir(parents=True, exist_ok=True)

for p in src.glob("*.svg"):
    s = p.read_text(encoding="utf-8")
    before = len(s)
    s = re.sub(r"<clipPath\b.*?</clipPath>", "", s, flags=re.DOTALL)
    s = re.sub(r'\sclip-path="[^"]*"', "", s)
    s = re.sub(r"<mask\b.*?</mask>", "", s, flags=re.DOTALL)  # check output before keeping this
    s = re.sub(r'\smask="[^"]*"', "", s)
    (dst / p.name).write_text(s, encoding="utf-8")
    print(f"{p.name}: removed {before - len(s)} chars")