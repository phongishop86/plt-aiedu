"""Chạy từng đoạn code của cấp AI Chuyên sâu và ghi code + kết quả thật vào assets/js/code-chuyen-sau.js.
Chạy: python3 tools/build_code_chuyen_sau.py  (cần numpy, scikit-learn)"""
import json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "code-chuyen-sau"
out = {}
for f in sorted(SRC.glob("*.py")):
    r = subprocess.run([sys.executable, "-I", f.name], cwd=SRC, capture_output=True, text=True, timeout=300,
                       env={"PYTHONWARNINGS": "ignore", "PATH": "/usr/bin:/bin"})
    if r.returncode != 0:
        sys.exit(f"{f.name} lỗi:\n{r.stderr}")
    out[f.stem] = {"code": f.read_text(encoding="utf-8").rstrip("\n"), "out": r.stdout.rstrip("\n")}
    print(f.stem, "ok")
(ROOT / "assets" / "js" / "code-chuyen-sau.js").write_text(
    "/* Tự sinh bởi tools/build_code_chuyen_sau.py — không sửa tay. */\nwindow.CS_CODE = "
    + json.dumps(out, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
