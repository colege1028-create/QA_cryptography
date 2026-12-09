"""掃描 repo 音樂資料夾裡的音檔，產生 playlist.js 給 timer.html 的播放列表。
用法：python3 build_playlist.py [資料夾名稱，預設 audio]
順序照檔名排（數字照大小），想指定順序就在檔名前加 01-、02-。
資料夾不是 audio 時，timer.html 的 MUSIC_DIR 也要改成同一個名稱。"""
import json, os, re, sys, unicodedata

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
name = sys.argv[1] if len(sys.argv) > 1 else "audio"
folder = os.path.join(REPO, name)
EXTS = (".mp3", ".m4a", ".ogg", ".wav")

def natural(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", s)]

os.makedirs(folder, exist_ok=True)
files = sorted(
    (unicodedata.normalize("NFC", f) for f in os.listdir(folder)
     if f.lower().endswith(EXTS) and not f.startswith(".")),
    key=natural,
)
js = ("// 由 產生工具/build_playlist.py 依資料夾內的音檔產生；增刪音檔後重新執行。\n"
      "window.PLAYLIST = " + json.dumps(files, ensure_ascii=False, indent=1) + ";\n")
with open(os.path.join(folder, "playlist.js"), "w", encoding="utf-8") as fh:
    fh.write(js)
print(f"{name}/playlist.js：{len(files)} 首")
for i, f in enumerate(files, 1):
    print(f"  {i}. {f}")
