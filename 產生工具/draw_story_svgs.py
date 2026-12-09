"""產生故事題與序幕的示意圖到 repo 的 assets/。用法：python3 draw_story_svgs.py
圖上不印題號（標題會去掉「第 N 題：」），增刪題目、題號順延時不必重畫。"""
import os,re,sys
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),"assets")
BG="#f7f7f4"; INK="#1f2933"; BLUE="#2563eb"; AMB="#f59e0b"; RED="#dc2626"; GRAY="#9aa5b1"; LG="#cbd2d9"; MUTED="#616e7c"; W="#ffffff"
FONT='font-family="PingFang TC, Microsoft JhengHei, Noto Sans TC, Helvetica, Arial, sans-serif"'  # Microsoft JhengHei：Windows 內建正黑體
def svg(title,body,cap=""):
    title=re.sub(r"^第 \d+ 題：","",title)  # 圖上不印題號
    c=f'<text x="40" y="430" font-size="18" fill="{MUTED}">{cap}</text>' if cap else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" {FONT}>
<title>{title}</title>
<rect width="800" height="450" fill="{BG}"/>
<text x="40" y="52" font-size="26" font-weight="700" fill="{INK}">{title}</text>
{body}
{c}
</svg>
'''
def t(x,y,s,size=20,fill=INK,anchor="middle",bold=False):
    b=' font-weight="700"' if bold else ""
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}"{b}>{s}</text>'
def person(x,y,who,label=None,s=1.0):
    col={"東東":BLUE,"東東醬":AMB,"西西":INK,"村長":GRAY,"假郵差":INK,"假村長":INK,"村民":LG}[who]
    r=22*s
    g=f'<g><circle cx="{x}" cy="{y-60*s}" r="{r}" fill="{col}"/><rect x="{x-28*s}" y="{y-34*s}" width="{56*s}" height="{64*s}" rx="{14*s}" fill="{col}"/>'
    if who in("西西","假郵差","假村長"):
        g+=f'<circle cx="{x-8*s}" cy="{y-62*s}" r="{4*s}" fill="{W}"/><circle cx="{x+8*s}" cy="{y-62*s}" r="{4*s}" fill="{W}"/>'
    if who in("村長","假村長"):
        g+=f'<rect x="{x-22*s}" y="{y-88*s}" width="{44*s}" height="{8*s}" fill="{INK}"/><rect x="{x-14*s}" y="{y-108*s}" width="{28*s}" height="{22*s}" fill="{INK}"/>'
    if who=="假郵差":
        g+=f'<path d="M{x-24*s} {y-74*s} q{24*s} {-26*s} {48*s} 0 z" fill="{BLUE}"/><rect x="{x-6*s}" y="{y-80*s}" width="{40*s}" height="{6*s}" fill="{BLUE}"/>'
    g+=t(x,y+58*s,label or who,20*s if s>=0.8 else 16)+"</g>"
    return g
def letter(x,y,w=90,h=60,text="",mark=None):
    g=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{W}" stroke="{INK}" stroke-width="2"/><path d="M{x} {y} L{x+w/2} {y+h*0.55} L{x+w} {y}" fill="none" stroke="{INK}" stroke-width="2"/>'
    if text: g+=t(x+w/2,y+h+24,text,16,MUTED)
    return g
def key(x,y,col=INK,s=1.0):
    return f'<circle cx="{x}" cy="{y}" r="{12*s}" fill="none" stroke="{col}" stroke-width="{5*s}"/><path d="M{x+12*s} {y} h{40*s} M{x+40*s} {y} v{12*s} M{x+50*s} {y} v{9*s}" stroke="{col}" stroke-width="{5*s}" fill="none"/>'
def box(x,y,w=80,h=60,col=BLUE,open_=False,stamp=None):
    g=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{W}" stroke="{col}" stroke-width="3"/>'
    lx=x+w/2
    if open_:
        g+=f'<path d="M{lx-10} {y+18} v-14 a10 10 0 0 1 20 0 v-6" fill="none" stroke="{col}" stroke-width="4"/>'
    else:
        g+=f'<path d="M{lx-10} {y+18} v-14 a10 10 0 0 1 20 0 v14" fill="none" stroke="{col}" stroke-width="4"/>'
    g+=f'<rect x="{lx-14}" y="{y+14}" width="28" height="22" rx="3" fill="{col}"/>'
    return g
def house(x,y,label,col=LG,above=False):
    ly=y-96 if above else y+26
    return f'<path d="M{x-40} {y} v-50 l40 -34 l40 34 v50 z" fill="{W}" stroke="{col}" stroke-width="3"/>'+t(x,ly,label,18)
def heart(x,y,s=1,col=AMB):
    return f'<path d="M{x} {y+14*s} C{x-26*s} {y-4*s},{x-14*s} {y-24*s},{x} {y-10*s} C{x+14*s} {y-24*s},{x+26*s} {y-4*s},{x} {y+14*s} z" fill="{col}"/>'
def arrow(x1,y1,x2,y2,col=INK,dash=False):
    d=' stroke-dasharray="8 6"' if dash else ""
    import math
    a=math.atan2(y2-y1,x2-x1);L=12
    p1=(x2-L*math.cos(a-0.45),y2-L*math.sin(a-0.45));p2=(x2-L*math.cos(a+0.45),y2-L*math.sin(a+0.45))
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="3"{d}/><path d="M{x2} {y2} L{p1[0]:.1f} {p1[1]:.1f} L{p2[0]:.1f} {p2[1]:.1f} z" fill="{col}"/>'
def label(x,y,s):  # A/B tag
    return f'<rect x="{x}" y="{y-24}" width="34" height="32" rx="6" fill="{INK}"/>'+t(x+17,y,s,20,W,bold=True)
F={}
# prologue
F["story-00a-village.svg"]=svg("序幕：村莊",
 f'<rect x="40" y="200" width="720" height="40" fill="{LG}"/>'+t(560,226,"村裡唯一的路",16,MUTED)
 +house(110,195,"東東醬家（西）",above=True)+house(690,195,"東東家（東）",above=True)+house(400,195,"西西家",INK,above=True)
 +house(400,360,"村長家（村口）",GRAY)+f'<rect x="385" y="240" width="30" height="70" fill="{LG}"/>'
 +person(200,390,"東東醬",s=0.7)+person(600,390,"東東",s=0.7))
F["story-00b-dongdong.svg"]=svg("序幕：東東的心事",
 person(260,320,"東東")+letter(340,220)+heart(385,250,0.8)
 +f'<rect x="500" y="110" width="240" height="60" rx="8" fill="{AMB}"/>'+t(620,150,"本週末　豐收祭",24,W,bold=True)
 +t(600,300,"祭典前，送出告白信",22))
F["story-00c-xixi.svg"]=svg("序幕：西西的心事",
 house(220,330,"西西家",INK)+person(330,330,"西西")+heart(420,230,0.8)
 +t(560,210,"誰經過？",22)+t(560,250,"手上拿著什麼？",22)
 +t(560,320,"不計多項式時間的代價",22,BLUE,bold=True))
# Q1
F["story-01-letter-changed.svg"]=svg("第 1 題：信被改了一個字",
 f'<rect x="220" y="100" width="360" height="240" fill="{W}" stroke="{INK}" stroke-width="2"/>'
 +t(400,190,"我　　　你很久了",34)
 +t(352,190,"喜歡",34)+f'<line x1="316" y1="180" x2="390" y2="180" stroke="{INK}" stroke-width="4"/>'
 +t(352,140,"討厭",30,BLUE,bold=True)+t(400,300,"—— 東東",22,MUTED)
 +person(680,360,"西西",s=0.8))
# Q2
F["story-02-two-ways.svg"]=svg("第 2 題：兩種送信方法",
 label(40,130,"A")+person(140,180,"東東",s=0.7)+letter(200,100,60,40)+person(320,180,"東東醬",s=0.7)+t(230,180,"當面交",18,MUTED)
 +label(420,130,"B")+person(500,180,"東東",s=0.7)+arrow(540,120,610,120)+f'<rect x="615" y="95" width="60" height="50" rx="6" fill="{LG}"/>'+t(645,128,"信箱",16)
 +arrow(675,120,740,120)+t(640,175,"信裡寫暗號",18,MUTED)
 +person(640,380,"西西",s=0.7)+arrow(640,290,645,200,INK,True))
# Q3
F["story-03-same-key.svg"]=svg("第 3 題：見面一次就夠",
 person(220,320,"東東")+person(580,320,"東東醬")+key(300,200,BLUE)+key(450,200,BLUE)
 +t(400,140,"同一套暗號規則",24,BLUE,bold=True)+t(400,390,"之後寫信、讀信都用它",20,MUTED))
# Q4
F["story-04-new-key.svg"]=svg("第 4 題：換一套新暗號",
 key(170,200,GRAY)+t(200,250,"舊規則",20,MUTED)+arrow(260,200,380,200)+key(420,200,BLUE)+t(450,250,"新規則",20)
 +t(600,210,"怎麼交給",22)+t(600,245,"東東醬？",22)+person(400,410,"西西",s=0.7))
# Q5
cells="".join(f'<rect x="{60+i*28}" y="150" width="24" height="34" rx="4" fill="{BLUE if i==2 else W}" stroke="{INK}" stroke-width="1.5"/>' for i in range(25))
F["story-05-shift25.svg"]=svg("第 5 題：一個晚上就破了",
 cells+t(400,220,"位移 1, 2, 3 …… 25：一種一種試",22)+t(400,260,"試到第 3 種：破了！",22,BLUE,bold=True)
 +person(400,410,"西西",s=0.7)+f'<circle cx="700" cy="110" r="26" fill="{AMB}"/><circle cx="712" cy="100" r="24" fill="{BG}"/>')
# Q6
coins="";
for i,(n,c) in enumerate([(1,2),(2,4),(3,8),(4,16)]):
    x=100+i*170
    coins+="".join(f'<circle cx="{x+j*22}" cy="170" r="16" fill="{AMB}" stroke="{INK}" stroke-width="1.5"/>' for j in range(n))
    coins+=t(x+ (n-1)*11,230,f"{n} 枚",20)+t(x+(n-1)*11,265,f"{c} 種",24,BLUE,bold=True)
F["story-06-coins.svg"]=svg("第 6 題：多一位有多難",
 coins+t(400,330,"每多一枚硬幣，西西要試的次數就翻倍",22)+t(400,370,"要擲幾枚才安全？",22,MUTED))
# Q7
F["story-07-lifetime.svg"]=svg("第 7 題：西西一輩子也試不完",
 person(160,330,"西西",label="年輕的西西")+arrow(240,260,560,260)+person(640,330,"西西",label="老了的西西")
 +f'<line x1="690" y1="300" x2="700" y2="390" stroke="{INK}" stroke-width="5"/>'
 +t(400,230,"試、試、試……",22)+t(400,310,"還沒試完",24,BLUE,bold=True))
# Q8
days=["一","二","三","四","五","六","日"]
cal="".join(f'<rect x="{80+i*90}" y="110" width="80" height="110" rx="6" fill="{W}" stroke="{LG}" stroke-width="2"/>'+t(120+i*90,140,"週"+d,18,MUTED)+letter(95+i*90,155,50,34) for i,d in enumerate(days))
F["story-08-every-evening.svg"]=svg("第 8 題：西西盯著信箱",
 cal+t(400,255,"每天傍晚　都有一封信寄給東東醬",20)
 +person(330,410,"西西",s=0.7)+f'<rect x="380" y="320" width="70" height="60" fill="{W}" stroke="{INK}" stroke-width="2"/>'+t(415,345,"正",18)+t(415,370,"正 丅",18))
# Q9
F["story-09-fake-postman.svg"]=svg("第 9 題：傍晚來了一個郵差",
 house(140,330,"東東家")+person(250,330,"東東")+letter(310,230,60,40)+arrow(380,250,450,250)
 +person(520,330,"假郵差",label="郵差？")+t(690,240,"信送不到",22,BLUE,bold=True)+person(690,390,"東東醬",s=0.6))
# Q10
boxes="".join(box(130+i*110,170,80,60,AMB,open_=True) for i in range(5))
F["story-10-open-boxes.svg"]=svg("第 10 題：村口的箱子",
 boxes+t(400,270,"誰都能拿一個箱子，把信鎖進去",22)+person(220,410,"東東醬",s=0.7)+key(300,345,AMB)+t(470,350,"開箱的鑰匙只有她有",20,MUTED))
# Q11
F["story-11-swap.svg"]=svg("第 11 題：箱子被掉包了",
 person(120,330,"東東")+box(190,200,70,52,INK)+arrow(270,226,330,226)+person(400,330,"西西")
 +t(400,150,"喜歡 → 討厭",22,BLUE,bold=True)+arrow(470,226,530,226)+box(540,200,70,52,AMB)+person(690,330,"東東醬"))
# Q12
F["story-12-fake-chief.svg"]=svg("第 12 題：村長也是假的",
 house(170,300,"村長家",GRAY)+person(290,330,"村長")+box(330,250,60,46,AMB)
 +person(570,330,"假村長",label="「我是村長」")
 +f'<rect x="460" y="300" width="220" height="14" fill="{MUTED}"/><rect x="470" y="314" width="10" height="40" fill="{MUTED}"/><rect x="660" y="314" width="10" height="40" fill="{MUTED}"/>'
 +box(465,254,56,44,INK)+box(620,254,56,44,INK)+t(400,140,"哪一個才是真的？",24))
# Q13
F["story-13-stolen-key.svg"]=svg("第 13 題：鑰匙被偷了",
 person(130,330,"東東醬")+t(130,180,"鑰匙不見了！",20,BLUE,bold=True)
 +person(380,330,"村民",s=0.8)+box(420,240,56,42,AMB)+person(560,330,"村民",s=0.8)+box(600,240,56,42,AMB)
 +t(500,170,"已經拿走舊箱子的村民",20,MUTED)+person(720,330,"村長",s=0.8))
# Q14
F["story-14-two-letters.svg"]=svg("第 14 題：兩封都署名東東",
 f'<rect x="150" y="100" width="200" height="240" fill="{W}" stroke="{INK}" stroke-width="2"/>'+t(250,200,"我喜歡你",24)+t(300,300,"—— 東東",20)
 +f'<rect x="450" y="100" width="200" height="240" fill="{W}" stroke="{INK}" stroke-width="2"/>'+t(550,200,"我喜歡你",24)+t(600,300,"—— 東東",20)
 +t(400,230,"？",48,BLUE,bold=True))
# 新增：第 7 題之後〈破不了，那就亂改〉
def blk(x,y,fill=W,stroke=INK):
    return f'<rect x="{x}" y="{y}" width="46" height="34" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
row1="".join(blk(200+i*58,100,LG if i!=3 else W,BLUE if i==3 else INK) for i in range(8))
row2="".join(blk(200+i*58,220,BLUE if i==5 else W) for i in range(8))
F["story-07b-tamper.svg"]=svg("破不了，那就亂改",
 t(180,123,"上週的信",18,MUTED,"end")+row1+t(180,243,"這週的信",18,MUTED,"end")+row2
 +arrow(397,138,483,214,BLUE,True)+t(470,175,"剪下、貼上",18,BLUE,"start",True)
 +person(110,400,"西西",s=0.7)+t(560,315,"東東醬：「這句話是什麼意思？」",20)
 +t(560,355,"信被動過，她卻看不出來",20,MUTED))
# 新增：第 12 題之後〈村長忙不過來〉
queue="".join(person(380+i*82,330,"村民",label="",s=0.6) for i in range(5))
F["story-12b-busy-chief.svg"]=svg("村長忙不過來",
 house(130,330,"村長家",GRAY)+person(240,330,"村長",s=0.8)+t(240,195,"忙不過來！",20,BLUE,bold=True)
 +queue+t(545,210,"排隊拿箱子的村民",20,MUTED)+arrow(360,300,300,300)
 +t(400,415,"怎麼讓村長不用每次都在場？",22))
# 新增：第 14 題之後〈改一個字〉
F["story-14b-one-word.svg"]=svg("改一個字",
 f'<rect x="160" y="90" width="340" height="270" fill="{W}" stroke="{INK}" stroke-width="2"/>'
 +t(330,200,"我　　　你",34)+t(330,200,"喜歡",34)+f'<line x1="294" y1="190" x2="366" y2="190" stroke="{INK}" stroke-width="4"/>'
 +t(330,148,"討厭",30,BLUE,bold=True)+t(300,300,"—— 東東",22,MUTED)
 +f'<circle cx="430" cy="300" r="32" fill="none" stroke="{RED}" stroke-width="5"/>'+t(430,312,"東",30,RED,bold=True)
 +person(650,360,"西西",s=0.8)+t(650,200,"章沒動喔",20,anchor="middle"))
# Q15
F["story-15-reply.svg"]=svg("第 15 題：東東約會邀請結果",
 person(250,290,"東東")+heart(400,190,1.4)+person(550,290,"東東醬")
 +label(250,415,"A")+t(320,412,"答應",20,anchor="start")+label(470,415,"B")+t(540,412,"拒絕",20,anchor="start"))
for n,c in F.items():
    open(os.path.join(out,n),"w",encoding="utf-8").write(c)
print(len(F))
