"""從 vault 的 合格題庫/ Markdown 產生 repo 根目錄的 questions.js。用法：python3 build_questions.py [合格題庫路徑]"""
import re, json, os, sys, html
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# repo 在 vault 的 remote/QA_cryptography/，題庫在 03-courses/07-cybersecurity/密碼學期末團康/合格題庫/
QB=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.dirname(REPO)),"03-courses","07-cybersecurity","密碼學期末團康","合格題庫")
ASSETS=os.path.join(REPO,"assets")
warn=[]
def inline(s):
    out=[];i=0
    # protect math
    parts=re.split(r"(\$[^$]+\$)",s)
    res=""
    for p in parts:
        if p.startswith("$") and p.endswith("$") and len(p)>1:
            res+="\\("+html.escape(p[1:-1],quote=False)+"\\)"; continue
        e=html.escape(p,quote=False)
        e=re.sub(r"`([^`]+)`",r"<code>\1</code>",e)
        e=re.sub(r"\*\*(.+?)\*\*",r"<strong>\1</strong>",e)
        def wl(m):
            target,label=m.group(1),m.group(2) or m.group(1)
            q=re.search(r"第 (\d+) 題",target)
            if q and "#" in target: return f'<a href="#" data-jump="{q.group(1)}">{label}</a>'
            return label
        e=re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]",wl,e)
        e=re.sub(r"\[([^\]]+)\]\((https?://(?:[^()\s]|\([^()\s]*\))+)\)",r'<a href="\2" target="_blank" rel="noopener">\1</a>',e)
        res+=e
    return res
def block_html(b):
    lines=b.split("\n")
    if all(l.startswith("- ") for l in lines):
        return "<ul>"+"".join(f"<li>{inline(l[2:])}</li>" for l in lines)+"</ul>"
    return "<p>"+"<br>".join(inline(l) for l in lines)+"</p>"
def images(line):
    res=[]
    for f,w in re.findall(r"!\[\[([^\]|]+)(?:\|(\d+))?\]\]",line):
        f=os.path.basename(f)
        if os.path.exists(os.path.join(ASSETS,f)):
            res.append({"src":"./assets/"+f,"width":int(w) if w else None})
        else: warn.append("missing image: "+f)
    return res
def blocks(text):
    return [b.strip("\n") for b in re.split(r"\n\s*\n",text) if b.strip()]
def parse_question(num,title,body,stage):
    q={"type":"question","id":num,"stage":stage,"title":title,"scene":"","images":[],"credit":"","options":{},"notes":{},"answer":"","reason":"","revealImages":[],"revealCredit":"","sources":"","jumps":[]}
    m=re.search(r"\(link to (\d+) 題\)",title)
    if m:
        q["jumps"].append({"label":f"延伸：第 {m.group(1)} 題","target":int(m.group(1))})
        q["title"]=title.replace(m.group(0),"").strip()
    phase="stem"; lastimg=None
    for b in blocks(body):
        lines=b.split("\n")
        if all(re.match(r"- \*\*[AB]\. ",l) for l in lines):
            for l in lines:
                mm=re.match(r"- \*\*([AB])\. (.+?)\*\*(.*)$",l)
                k,txt,rest=mm.group(1),mm.group(2),mm.group(3)
                rest=re.sub(r"→\s*\[\[[^\]]*\]\]","",rest).strip()
                q["options"][k]=inline(txt)
                if rest: q["notes"][k]=inline(rest.strip("() （）"))
            phase="options"; continue
        if b.startswith("**正解"):
            mm=re.match(r"\*\*正解：([AB])\*\*",b)
            if mm: q["answer"]=mm.group(1)
            else:
                q["answer"]="vote"; q["voteText"]=inline(re.sub(r"\*\*","",b).replace("正解：",""))
            phase="answer"; continue
        if b.startswith("**解說**"):
            q["reason"]=inline(re.sub(r"^\*\*解說\*\*[：:]","",b)); continue
        if b.startswith("揭曉時顯示"): phase="reveal"; continue
        if b.lstrip().startswith("![["):
            imgs=images(b)
            if phase in("stem","options"): q["images"]+=imgs; lastimg="stem" if imgs else lastimg
            else: q["revealImages"]+=imgs; lastimg="reveal" if imgs else lastimg
            continue
        if b.startswith("圖片："):
            if lastimg=="stem": q["credit"]=inline(b)
            elif lastimg=="reveal": q["revealCredit"]=inline(b)
            continue
        if b.startswith("來源："): q["sources"]=inline(b); continue
        if phase=="stem": q["scene"]+=block_html(b)
        else: q["reason"]+= (" " if q["reason"] else "")+inline(b)
    return q
slides=[{"type":"cover"},{"type":"toc"},{"type":"rules"}]
STAGE_NAME={"第一階段　紙條時代":"第一幕　紙條時代","第二階段　西西的反擊":"第二幕　西西的反擊","第三階段　村長登場":"第三幕　村長登場"}
def parse_file(path,part):
    s=open(path,encoding="utf-8").read()
    toks=re.split(r"^(#{1,2}) (.+)$",s,flags=re.M)
    pre=toks[0]; i=1; stage=""
    while i<len(toks):
        lvl,head,body=toks[i],toks[i+1].strip(),toks[i+2]; i+=3
        if lvl=="#":
            stage=STAGE_NAME.get(head,head)
            intro=""
            if part=="life":
                ids=[int(n) for n in re.findall(r"^## 第 (\d+) 題",s,flags=re.M)]  # 依實際題號產生範圍
                intro=f"<p>第 {min(ids)}–{max(ids)} 題：生活中的資安選擇題。</p>" if ids else ""
            slides.append({"type":"stage","title":stage,"text":intro}); continue
        m=re.match(r"第 (\d+) 題\s*(.*)",head)
        if m:
            slides.append(parse_question(int(m.group(1)),m.group(2).strip(),body,stage)); continue
        if head=="序幕":
            cur=None
            for b in blocks(body):
                mm=re.match(r"\*\*(第 \d+ 張)：(.+?)\*\*\n?(.*)",b,re.S)
                if mm:
                    cur={"type":"story","title":"序幕："+mm.group(2),"text":block_html(mm.group(3).strip()) if mm.group(3).strip() else "","images":[]}
                    slides.append(cur); continue
                if b.startswith("![[") and cur: cur["images"]+=images(b); continue
                if cur:
                    if re.match(r"(主持人|旁白)",b): cur.setdefault("script","");cur["script"]+=block_html(b)
                    else: cur["text"]+=block_html(b)
            continue
        m=re.match(r"結局 ([AB]) (.+)",head)
        if m:
            notes="".join(block_html(b) for b in blocks(body) if not b.startswith("→"))
            show={"A":"<p>東東告白成功了！</p>","B":"<p>東東醬：「我們先當朋友吧。」</p>"}[m.group(1)]
            slides.append({"type":"ending","key":m.group(1),"title":"結局 "+m.group(1)+"："+m.group(2),"text":show,"script":notes}); continue
        warn.append("unhandled heading: "+head)
parse_file(os.path.join(QB,"第一階段 紙條時代.md"),"story")
parse_file(os.path.join(QB,"第二階段 生活資安.md"),"life")
slides.append({"type":"end"})
for sl in slides:
    if sl["type"]=="question" and sl["answer"] not in("A","B","vote"): warn.append(f"no answer Q{sl['id']}")
js="// 由合格題庫 Markdown 產生；也可以直接修改這個檔案。\nconst slides = "+json.dumps(slides,ensure_ascii=False,indent=1)+";\n"
open(os.path.join(REPO,"questions.js"),"w",encoding="utf-8").write(js)
print(len(slides),"slides");print("\n".join(warn))
