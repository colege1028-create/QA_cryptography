"""產生第 16 題之後（生活資安）的自製示意圖到 repo 的 assets/。用法：python3 draw_life_svgs.py"""
import os,sys
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),"assets")
BG="#f7f7f4"; INK="#1f2933"; BLUE="#2563eb"; GRAY="#cbd2d9"; MUTED="#616e7c"
FONT='font-family="PingFang TC, Microsoft JhengHei, Noto Sans TC, Helvetica, Arial, sans-serif"'  # Microsoft JhengHei：Windows 內建正黑體
def svg(body,title):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" {FONT}>
<title>{title}</title>
<rect width="800" height="450" fill="{BG}"/>
{body}
</svg>
'''
files={}
# Q16 key length bars
files["key-length-bars.svg"]=svg(f'''
<text x="40" y="60" font-size="28" font-weight="700" fill="{INK}">同樣的安全強度，key 要多長？</text>
<text x="40" y="150" font-size="24" fill="{INK}">AES-128</text>
<rect x="200" y="125" width="{540*128/3072:.1f}" height="36" rx="4" fill="{BLUE}"/>
<text x="{200+540*128/3072+12:.1f}" y="152" font-size="22" fill="{MUTED}">128 bit</text>
<text x="40" y="250" font-size="24" fill="{INK}">RSA-3072</text>
<rect x="200" y="225" width="540" height="36" rx="4" fill="{INK}"/>
<text x="200" y="300" font-size="22" fill="{MUTED}">3072 bit，長度是 AES 的 24 倍</text>
<text x="40" y="400" font-size="20" fill="{MUTED}">RSA 有 GNFS 這條捷徑，只能靠更長的 key 補回來</text>
''',"AES-128 與 RSA-3072 的 key 長度比較")
# Q20 bitcoin drop schematic
pts=[(60,170),(160,160),(260,175),(360,150),(460,165),(560,160),(600,175),(640,205),(680,225),(740,230)]
d="M"+" L".join(f"{x} {y}" for x,y in pts)
files["bitcoin-drop-schematic.svg"]=svg(f'''
<text x="40" y="60" font-size="28" font-weight="700" fill="{INK}">比特幣價格（示意）</text>
<line x1="60" y1="360" x2="760" y2="360" stroke="{GRAY}" stroke-width="2"/>
<path d="{d}" fill="none" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M560 160 L600 175 L640 205 L680 225 L740 230" fill="none" stroke="{BLUE}" stroke-width="6" stroke-linejoin="round"/>
<text x="600" y="290" font-size="30" font-weight="700" fill="{BLUE}">約 −12%</text>
<text x="560" y="400" font-size="20" fill="{MUTED}">2026/12/3</text>
''',"比特幣 2026/12/3 下跌示意")
# Q22 熱門數學難題的解決數
W=540/32
files["math-problems-bars.svg"]=svg(f'''
<text x="40" y="60" font-size="28" font-weight="700" fill="{INK}">最熱門的 100 個數學難題，解掉幾個？</text>
<text x="40" y="150" font-size="22" fill="{INK}">過去單年最多</text>
<text x="40" y="178" font-size="18" fill="{MUTED}">1984、2008 年</text>
<rect x="200" y="132" width="{4*W:.1f}" height="40" rx="4" fill="{GRAY}"/>
<text x="{200+4*W+12:.1f}" y="161" font-size="26" font-weight="700" fill="{INK}">4</text>
<text x="40" y="270" font-size="22" fill="{INK}">2026 年</text>
<text x="40" y="298" font-size="18" fill="{MUTED}">約半年</text>
<rect x="200" y="252" width="{32*W:.1f}" height="40" rx="4" fill="{BLUE}"/>
<text x="{200+32*W-56:.1f}" y="281" font-size="26" font-weight="700" fill="#ffffff">32</text>
<text x="40" y="400" font-size="20" fill="{MUTED}">2026 年的數字含尚待驗證的宣稱</text>
''',"熱門數學難題解決數：過去單年最多 4 個，2026 年約半年 32 個")
# Q23 signal group
members=["國安顧問","國防部長","副總統","國務卿","……"]
rows="".join(f'<circle cx="80" cy="{130+i*52}" r="18" fill="{GRAY}"/><text x="115" y="{138+i*52}" font-size="22" fill="{INK}">{m}</text>' for i,m in enumerate(members))
files["signal-group-schematic.svg"]=svg(f'''
<text x="40" y="60" font-size="28" font-weight="700" fill="{INK}">加密群組成員（示意）</text>
<rect x="40" y="90" width="360" height="330" rx="12" fill="#ffffff" stroke="{GRAY}" stroke-width="2"/>
{rows}
<rect x="440" y="180" width="320" height="120" rx="12" fill="#ffffff" stroke="{BLUE}" stroke-width="4"/>
<circle cx="490" cy="240" r="22" fill="{BLUE}"/>
<text x="530" y="233" font-size="24" font-weight="700" fill="{INK}">雜誌總編輯</text>
<text x="530" y="265" font-size="20" fill="{MUTED}">也在群組裡</text>
''',"Signal 群組示意")
# Q25 sticky note
files["postit-password-schematic.svg"]=svg(f'''
<rect x="170" y="60" width="460" height="290" rx="14" fill="{INK}"/>
<rect x="190" y="80" width="420" height="250" rx="6" fill="#323f4b"/>
<rect x="360" y="350" width="80" height="40" fill="{INK}"/>
<rect x="290" y="390" width="220" height="16" rx="6" fill="{INK}"/>
<g transform="rotate(-6 560 130)">
<rect x="480" y="70" width="150" height="130" fill="#fde68a"/>
<text x="495" y="115" font-size="20" fill="{INK}">password:</text>
<text x="495" y="150" font-size="16" fill="{INK}">● ● ● ● ● ●</text>
</g>
<text x="40" y="440" font-size="18" fill="{MUTED}">示意圖，非原始照片</text>
''',"螢幕上的便利貼密碼示意")
for n,c in files.items():
    open(os.path.join(out,n),"w",encoding="utf-8").write(c)
print("\n".join(files))
