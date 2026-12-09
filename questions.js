// 由合格題庫 Markdown 產生；也可以直接修改這個檔案。
const slides = [
 {
  "type": "cover"
 },
 {
  "type": "toc"
 },
 {
  "type": "rules"
 },
 {
  "type": "stage",
  "title": "第一幕　紙條時代",
  "text": ""
 },
 {
  "type": "story",
  "title": "序幕：村莊",
  "text": "<p>在一座小村莊裡，東邊住著東東，西邊住著東東醬。村子只有一條主要的路，路中間是西西的家。村長住在村口，大家有事都會找他作證。</p>",
  "images": [
   {
    "src": "./assets/story-00a-village.svg",
    "width": 400
   }
  ]
 },
 {
  "type": "story",
  "title": "序幕：東東的心事",
  "text": "<p>東東喜歡東東醬很久了。這個週末是村裡的豐收祭，他決定在祭典前送出一封告白信。</p>",
  "images": [
   {
    "src": "./assets/story-00b-dongdong.svg",
    "width": 400
   }
  ]
 },
 {
  "type": "story",
  "title": "序幕：西西的心事",
  "text": "<p>問題是，西西也喜歡東東醬。他每天坐在家門口，看著誰經過、手上拿著什麼。為了搶在東東前面，他願意不計多項式時間的代價。</p>",
  "images": [
   {
    "src": "./assets/story-00c-xixi.svg",
    "width": 400
   }
  ],
  "script": "<p>主持人：「接下來，請大家幫東東想辦法。」</p>"
 },
 {
  "type": "question",
  "id": 1,
  "stage": "第一幕　紙條時代",
  "title": "信被改了一個字",
  "scene": "<p>東東在信裡寫：「我喜歡你很久了。」<br>他最怕的不是被西西偷看，而是西西偷偷動手腳，例如把「喜歡」改成「討厭」。<br>東東不希望信被修改，這對應 CIA 的哪一個概念？</p>",
  "images": [
   {
    "src": "./assets/story-01-letter-changed.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "Confidentiality（機密性）",
   "B": "Integrity（完整性）"
  },
  "notes": {},
  "answer": "B",
  "reason": "Integrity 保護的是內容沒有被竄改，confidentiality 保護的是內容不被看見。就算西西看得懂信，只要改不了，integrity 就還在。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 2,
  "stage": "第一幕　紙條時代",
  "title": "兩種送信方法",
  "scene": "<p>東東怕信被西西改掉，想了兩種送信的方法。哪一種比較能保住信的內容？</p>",
  "images": [
   {
    "src": "./assets/story-02-two-ways.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "鼓起勇氣，親手把信交給東東醬（face-to-face）。",
   "B": "把信寫成暗號，照常放進信箱寄出（加密傳信）。"
  },
  "notes": {},
  "answer": "A",
  "reason": "當面交，中間沒人經手，face-to-face 永遠最安全。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 3,
  "stage": "第一幕　紙條時代",
  "title": "見面一次就夠",
  "scene": "<p>可是東東太害羞，不能每封信都當面交。他想趁見面那一次，和東東醬約好同一套暗號規則。之後寫信、讀信都用這套規則。這是對應到哪一種觀念？</p>",
  "images": [
   {
    "src": "./assets/story-03-same-key.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "對稱式加密（symmetric）",
   "B": "非對稱式加密（asymmetric）"
  },
  "notes": {},
  "answer": "A",
  "reason": "加密、解密用同一把 key，就是對稱式。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 4,
  "stage": "第一幕　紙條時代",
  "title": "換一套新暗號",
  "scene": "<p>可是，要是這套規則被西西知道了，以後的信不就全都破功了？東東決定定期換一套新的暗號規則。新規則要怎麼交給東東醬？</p>",
  "images": [
   {
    "src": "./assets/story-04-new-key.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "用舊暗號把新規則寫進信裡，寄過去就好。",
   "B": "再見面一次，當面約好新規則。"
  },
  "notes": {},
  "answer": "B",
  "reason": "用舊 key 傳新 key，舊的一被破，新的也跟著破，一把破了後面全破。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "stage",
  "title": "第二幕　西西的反擊",
  "text": ""
 },
 {
  "type": "question",
  "id": 5,
  "stage": "第二幕　西西的反擊",
  "title": "一個晚上就破了",
  "scene": "<p>西西攔下暗號信，發現東東只是把每個字母往後移幾格。這種規則只有 25 種可能，西西一種一種試，一個晚上就破了。東東要升級，哪個比較好？</p>",
  "images": [
   {
    "src": "./assets/story-05-shift25.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "換成可能性多到試不完的規則，就算西西知道寫法也不怕。",
   "B": "規則不變，但把「用位移寫的」這件事藏好，不讓西西知道。"
  },
  "notes": {},
  "answer": "A",
  "reason": "安全要靠 key 夠多，不能靠把方法藏起來（Kerckhoffs's principle）。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 6,
  "stage": "第二幕　西西的反擊",
  "title": "多一位有多難",
  "scene": "<p>東東的新規則像一串硬幣，正面反面排成一列，每多一枚，西西要試的次數就翻倍。東東要擲幾枚硬幣（bit），才算安全？</p>",
  "images": [
   {
    "src": "./assets/story-06-coins.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "56 枚。",
   "B": "128 枚。"
  },
  "notes": {},
  "answer": "B",
  "reason": "56 bit 是 DES 的 key 長度，1998 年專用機器 56 小時就暴力破解了。128 bit 約有 3.4 × 10³⁸ 種，用礦機的效率，每試一次約 2 × 10⁻¹¹ J，試完要用掉全人類約 1,000 萬年的能源。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": [
   {
    "label": "延伸：第 19 題",
    "target": 19
   }
  ]
 },
 {
  "type": "question",
  "id": 7,
  "stage": "第二幕　西西的反擊",
  "title": "西西一輩子也試不完",
  "scene": "<p>東東的規則長到西西用盡一生也試不完。不過理論上，給西西無限的時間，他還是試得出來。這種安全叫什麼？</p>",
  "images": [
   {
    "src": "./assets/story-07-lifetime.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "Computationally secure",
   "B": "Unconditionally secure"
  },
  "notes": {},
  "answer": "A",
  "reason": "算不完叫 computationally secure；給無限時間也破不了，才叫 unconditionally secure。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 8,
  "stage": "第二幕　西西的反擊",
  "title": "破不了，那就亂改",
  "scene": "<p>西西一輩子也破不了暗號，乾脆亂改：把這週信裡的一段密文剪掉，換成上週信裡的一段。<br>東東醬讀到一句怪話，以為是東東寫錯字。<br>東東下次該怎麼做？</p>",
  "images": [
   {
    "src": "./assets/story-07b-tamper.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "把暗號換得更長，西西就改不動。",
   "B": "用整封信和暗號算出檢查碼，附在信尾。"
  },
  "notes": {},
  "answer": "B",
  "reason": "加密只管「看不懂」，不管「有沒有被改」，西西看不懂照樣能剪貼。要發現信被動過，得靠只有兩人算得出的 MAC（message authentication code）。第 1 題的擔心，這裡第一次有了解法。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 9,
  "stage": "第二幕　西西的反擊",
  "title": "西西盯著信箱",
  "scene": "<p>亂改會被檢查碼抓到，西西只好改盯著東東家的信箱。他發現東東每天傍晚都寄信。</p><p>西西一封也沒讀懂，卻已經知道每天傍晚是送信時間。<br>這個發現為東東帶來了什麼風險？</p>",
  "images": [
   {
    "src": "./assets/story-08-every-evening.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "西西能從寄信時間，推出暗號的規則（cryptanalysis）。",
   "B": "西西摸清了送信規律，能埋伏攔信（traffic analysis）。"
  },
  "notes": {},
  "answer": "B",
  "reason": "沒看懂內容，光看寄信的時間和規律也能被利用，這叫 traffic analysis，屬於 passive attack。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 10,
  "stage": "第二幕　西西的反擊",
  "title": "傍晚來了一個郵差",
  "scene": "<p>於是西西趁傍晚扮成郵差，在東東家門口收信。東東沒有起疑，把信交了出去。西西雖然讀不懂，但這封信再也沒有送到東東醬手上。東東下次該怎麼做？</p>",
  "images": [
   {
    "src": "./assets/story-09-fake-postman.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "先確認郵差的身分，再把信交出去。",
   "B": "把暗號換得更長、更難破。"
  },
  "notes": {},
  "answer": "A",
  "reason": "西西根本沒破暗號，是騙東東親手交出信，這叫 social engineering；暗號再強也沒用。信送不到，破壞的是 availability。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "stage",
  "title": "第三幕　村長登場",
  "text": ""
 },
 {
  "type": "question",
  "id": 11,
  "stage": "第三幕　村長登場",
  "title": "村口的箱子",
  "scene": "<p>郵差靠不住，見面又太害羞。東東醬想了個辦法：在村口放一排帶鎖的箱子，箱子都開著，誰都能拿一個把信放進去、喀一聲鎖上，但開箱的鑰匙只有她有。</p><p>這是哪一種加密？</p>",
  "images": [
   {
    "src": "./assets/story-10-open-boxes.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "對稱式加密（symmetric）",
   "B": "非對稱式加密（asymmetric）"
  },
  "notes": {},
  "answer": "B",
  "reason": "箱子誰都能拿來鎖（public key），鑰匙只在東東醬手上（private key），不必事先見面交 key。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 12,
  "stage": "第三幕　村長登場",
  "title": "箱子被掉包了",
  "scene": "<p>西西半夜把村口的箱子換成自己的。</p><p>東東鎖好信，西西攔下來打開，看完還把「喜歡」改成「討厭」，再鎖進東東醬真正的箱子。</p><p>兩人都以為在跟對方說話。這是什麼攻擊？</p>",
  "images": [
   {
    "src": "./assets/story-11-swap.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "Replay attack（重播攻擊）",
   "B": "Man-in-the-middle（中間人攻擊）"
  },
  "notes": {},
  "answer": "B",
  "reason": "西西卡在兩人中間，對兩邊各假裝成另一方，能看也能改，這叫 man-in-the-middle。Replay 是把舊訊息原封不動再送一次。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 13,
  "stage": "第三幕　村長登場",
  "title": "村長也是假的",
  "scene": "<p>東東醬想到一個辦法：把箱子交給村長保管，要寄信的人直接去找村長拿。可是西西扮成村長，在村口擺攤，發的全是自己的箱子。東東要怎麼分辨？</p>",
  "images": [
   {
    "src": "./assets/story-12-fake-chief.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "事先認得真村長，只去村長家拿箱子。",
   "B": "跟著大家，去人最多的那個攤位拿。"
  },
  "notes": {},
  "answer": "A",
  "reason": "人多不代表是真的，西西的攤位一樣能排滿人。信任要有起點，事先確認過的真村長就是 trust anchor；由他保管箱子，就是 public-key authority。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 14,
  "stage": "第三幕　村長登場",
  "title": "村長忙不過來",
  "scene": "<p>全村的人都跑去村長家拿箱子，村長忙到沒空吃飯。怎麼讓村長不用每次都在場？</p>",
  "images": [
   {
    "src": "./assets/story-12b-busy-chief.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "請幾個助手在村口代發，大家認助手就好。",
   "B": "村長在箱子上蓋自己的章，放哪裡都能驗。"
  },
  "notes": {},
  "answer": "B",
  "reason": "多找助手，等於多了幾個西西能假扮的對象。蓋了村長章的箱子就是 certificate（憑證）：只要認得村長的章（trust anchor），從誰手上拿到箱子都能驗。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 15,
  "stage": "第三幕　村長登場",
  "title": "鑰匙被偷了",
  "scene": "<p>東東醬的鑰匙被偷了，可是蓋著村長章的舊箱子，已經被不少村民拿走了。該怎麼辦？</p>",
  "images": [
   {
    "src": "./assets/story-13-stolen-key.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "村長在公告欄貼出「東東醬的舊箱子作廢」。",
   "B": "村長默默把還沒發出去的舊箱子換成新的。"
  },
  "notes": {},
  "answer": "A",
  "reason": "已經拿走舊箱子的人不知道鑰匙被偷，不公告就會繼續用。作廢的憑證要公告在 CRL（certificate revocation list）。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 16,
  "stage": "第三幕　村長登場",
  "title": "兩封都署名東東",
  "scene": "<p>信終於送到東東醬手上，可是西西也寫了一封假情書，署名「東東」。東東醬要怎麼確定哪封是東東寫的？</p>",
  "images": [
   {
    "src": "./assets/story-14-two-letters.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "比對筆跡：對上東東以前寫過的信。",
   "B": "比對印章：對上村長作證過的印模。"
  },
  "notes": {},
  "answer": "B",
  "reason": "筆跡能模仿，這顆章卻仿不出來：就算拿到印模（public key），也刻不出章（private key）。東東用章簽、大家用印模驗，這就是 digital signature。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 17,
  "stage": "第三幕　村長登場",
  "title": "改一個字",
  "scene": "<p>西西拿到東東蓋好章的真信，把「喜歡」改成「討厭」，章原封不動。東東醬會被騙嗎？</p>",
  "images": [
   {
    "src": "./assets/story-14b-one-word.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "不會：章蓋在信的指紋上，改字就對不上。",
   "B": "會：章是真的，一看就是東東寄的信。"
  },
  "notes": {},
  "answer": "A",
  "reason": "digital signature 簽的是整封信的指紋（hash），改一個字，指紋就變，章就對不上。第 1 題東東最怕的事，到這裡終於解決了。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 18,
  "stage": "第三幕　村長登場",
  "title": "東東約會邀請結果",
  "scene": "<p>信終於安全送到，東東醬確認是東東寫的，而且一個字都沒被改。她會怎麼回覆？</p>",
  "images": [
   {
    "src": "./assets/story-15-reply.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "答應",
   "B": "拒絕"
  },
  "notes": {},
  "answer": "vote",
  "reason": "",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": [],
  "voteText": "多數組選的那一個。 選了少數那邊的組別，這題算答錯；"
 },
 {
  "type": "ending",
  "key": "A",
  "title": "結局 A：豐收祭的約定",
  "text": "<p>東東告白成功了！</p>",
  "script": "<p>主持人：「有了大家的幫助，東東的信一路躲過偷看、竄改、假郵差和假村長，終於成功告白！豐收祭那晚，兩人一起去看煙火了。謝謝各位這一路幫東東出主意！」</p>"
 },
 {
  "type": "ending",
  "key": "B",
  "title": "結局 B：先當朋友",
  "text": "<p>東東醬：「我們先當朋友吧。」</p>",
  "script": "<p>看了這一路的故事，東東辛辛苦苦躲過西西那麼多招……你們竟然決定讓他失敗？好吧，東東醬說：『我們先當朋友吧。』</p><p>旁白 東東，加油，明年豐收祭再來</p>"
 },
 {
  "type": "stage",
  "title": "第二階段　生活資安",
  "text": "<p>第 19–30 題：生活中的資安選擇題。</p>"
 },
 {
  "type": "question",
  "id": 19,
  "stage": "第二階段　生活資安",
  "title": "演算法也能加快破解",
  "scene": "<p>接續 <a href=\"#\" data-jump=\"6\">第 6 題</a>：破 AES 只能一個一個試；破 RSA 卻有捷徑：用聰明的演算法做質因數分解，比暴力試快得多。</p><p>要達到同樣的安全強度，RSA 的 key 該比 AES 長還是短？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "差不多，RSA 也是 128 bit 左右就夠。",
   "B": "長很多，RSA 要約 3072 bit 才夠。"
  },
  "notes": {},
  "answer": "B",
  "reason": "RSA 被 General Number Field Sieve（GNFS）抄了近路，分解只要次指數時間，只好靠更長的 key 補回來；AES 沒有捷徑，128 bit 就夠。",
  "revealImages": [
   {
    "src": "./assets/key-length-bars.svg",
    "width": 400
   }
  ],
  "revealCredit": "圖片：自製示意圖。",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 20,
  "stage": "第二階段　生活資安",
  "title": "量子電腦來了，誰先倒？",
  "scene": "<p>量子電腦有兩招：</p><ul><li><strong>Shor's algorithm</strong>：質因數分解變得很快。</li><li><strong>Grover's algorithm</strong>：暴力搜尋的次數開根號。</li></ul><p>真正夠大的量子電腦出現後，哪一個比較危險？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "RSA（靠質因數分解很難）",
   "B": "AES-128（靠 key 多到試不完）"
  },
  "notes": {
   "A": "HTTPS、金融通訊"
  },
  "answer": "A",
  "reason": "Shor 讓 RSA 直接失效，Google 的 Gidney 2025 年估計不到 100 萬個 qubit、一週內就能分解 RSA-2048。AES 只被 Grover 砍掉一半的 bit 數，換成 256 bit 就好。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://arxiv.org/abs/1905.09749\" target=\"_blank\" rel=\"noopener\">Gidney &amp; Ekerå 2019</a>、<a href=\"https://arxiv.org/abs/2505.15917\" target=\"_blank\" rel=\"noopener\">Gidney 2025</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 21,
  "stage": "第二階段　生活資安",
  "title": "跑步紀錄洩漏了什麼",
  "scene": "<p>接續 <a href=\"#\" data-jump=\"9\">第 9 題</a>：西西沒讀懂信，光看送信規律就猜出很多事。下面哪一件真實事件，洩密的也不是內容，而是規律？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "二戰時，盟軍破解德軍的 Enigma 密碼機，讀出了潛艇的作戰命令。",
   "B": "2018 年，運動 App Strava 公開跑步熱點圖，畫出了海外軍事基地。"
  },
  "notes": {},
  "answer": "B",
  "reason": "Enigma 是內容被解密；Strava 沒洩漏任何一句內容，光是路線、時間這些 metadata 就夠了，跟西西數信一樣。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 22,
  "stage": "第二階段　生活資安",
  "title": "五角大廈披薩指數",
  "scene": "<p>連跑步路線都會洩密，那披薩呢？1990 年 8 月 1 日晚上，華盛頓一位 Domino's 加盟主發現，CIA 一個晚上訂了破紀錄的 21 盒披薩。隔天發生了什麼事？</p>",
  "images": [
   {
    "src": "./assets/pentagon-2008.jpg",
    "width": 400
   }
  ],
  "credit": "圖片：David B. Gleason，<a href=\"https://commons.wikimedia.org/wiki/File:The_Pentagon_January_2008.jpg\" target=\"_blank\" rel=\"noopener\">The Pentagon January 2008</a>，CC BY-SA 2.0。",
  "options": {
   "A": "伊拉克入侵科威特，引發波斯灣危機。",
   "B": "披薩店辦大促銷，先請 CIA 試吃。"
  },
  "notes": {},
  "answer": "A",
  "reason": "伊拉克 8 月 2 日入侵科威特。加班叫披薩，披薩量就洩漏了「今晚有大事」，這就是 metadata。不過五角大廈否認，也有分析師認為只是巧合，聽聽就好。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://en.wikipedia.org/wiki/Pentagon_pizza_theory\" target=\"_blank\" rel=\"noopener\">Wikipedia：Pentagon pizza theory</a>、<a href=\"https://www.euronews.com/2025/06/06/what-is-the-pentagon-pizza-theory-eating-away-at-the-internet\" target=\"_blank\" rel=\"noopener\">Euronews，2025</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 23,
  "stage": "第二階段　生活資安",
  "title": "比特幣突然大跌",
  "scene": "<p>2026 年 12 月 3 日，比特幣一天內跌了約 12%，一度跌破 51,000 美元。原因是什麼？</p>",
  "images": [
   {
    "src": "./assets/bitcoin-logo.svg",
    "width": 80
   },
   {
    "src": "./assets/bitcoin-drop-schematic.svg",
    "width": 320
   }
  ],
  "credit": "圖片：比特幣標誌 <a href=\"https://commons.wikimedia.org/wiki/File:Bitcoin_logo_clean.svg\" target=\"_blank\" rel=\"noopener\">Bitcoin logo clean</a>，CC0；價格線為自製示意圖。",
  "options": {
   "A": "有人用量子電腦破解簽章，盜走比特幣。",
   "B": "政府警告量子威脅，市場擔心簽章將來被破。"
  },
  "notes": {},
  "answer": "B",
  "reason": "沒有人真的破解比特幣。NSA 等機關要求加速改用 post-quantum cryptography；比特幣的 ECC 簽章也怕 Shor's algorithm，光是「將來可能被破」就讓市場恐慌。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance\" target=\"_blank\" rel=\"noopener\">The Record：NSA／CISA／ONCD 聲明</a>、<a href=\"https://www.valuewalk.com/amazon-apple-openai-nsa-post-quantum-cryptography-statement/\" target=\"_blank\" rel=\"noopener\">ValueWalk：科技公司聯名</a>、<a href=\"https://www.cnbc.com/2026/12/03/bitcoin-btc-crypto-quantum-security-risks.html\" target=\"_blank\" rel=\"noopener\">CNBC，2026/12/3</a>、<a href=\"https://coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk\" target=\"_blank\" rel=\"noopener\">CoinDesk，2026/12/3</a>、<a href=\"https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/\" target=\"_blank\" rel=\"noopener\">Google Research，2026/3</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 24,
  "stage": "第二階段　生活資安",
  "title": "證明黎曼猜想的是哪間公司？",
  "scene": "<p>一位數學家和他公司的 AI 一起發表了黎曼猜想的 證明，還用 Lean 寫成電腦可以逐步檢查的形式。是哪間公司？</p>",
  "images": [
   {
    "src": "./assets/riemann-portrait.jpg",
    "width": 200
   }
  ],
  "credit": "圖片：黎曼肖像，Smithsonian Institution，<a href=\"https://commons.wikimedia.org/wiki/File:Portrait_of_Bernhard_Riemann_(1826-1866),_Mathematician_(2551069295).jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a>，無著作權限制。",
  "options": {
   "A": "OpenAI",
   "B": "Anthropic"
  },
  "notes": {
   "A": "ChatGPT 那間",
   "B": "Claude 那間"
  },
  "answer": "B",
  "reason": "Anthropic 的數學家 Levent Alpöge 與 Claude 一起完成，證明經 Lean 逐步檢查。質數是 RSA 的基礎，但證明了黎曼猜想，也不代表就能快速做質因數分解，RSA 不會因此被破。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/\" target=\"_blank\" rel=\"noopener\">Scientific American</a>、<a href=\"https://www.washingtonpost.com/technology/2026/11/20/using-anthropic-ai-mathematician-claims-have-solved-riemann-hypothesis/\" target=\"_blank\" rel=\"noopener\">Washington Post，2026/11/20</a>、<a href=\"https://www.science.org/content/article/ai-may-have-solved-math-s-greatest-mystery-can-humans-understand-answer\" target=\"_blank\" rel=\"noopener\">Science</a>、<a href=\"https://gigazine.net/gsc_news/en/20261203-riemann-hypothesis-prize/\" target=\"_blank\" rel=\"noopener\">GIGAZINE：Clay 獎金審議</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 25,
  "stage": "第二階段　生活資安",
  "title": "最熱門的 100 個難題",
  "scene": "<p>有人把數學界研究最多的 100 個難題排了名次。<br>過去，人類一年最多只解掉其中 4 個。</p><p>2026 年有了 AI 幫忙，短短半年內呢？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "32 個，是以往紀錄的 8 倍。",
   "B": "5 個左右，跟以往紀錄差不多。"
  },
  "notes": {},
  "answer": "A",
  "reason": "2026 年約半年就有 32 個被報告解決，部分還在等數學家和 Lean 驗證。西西如果也有這種 AI，「多項式時間的代價」就更便宜了，所以 key 要留足餘裕、演算法要能隨時換（crypto agility）。",
  "revealImages": [
   {
    "src": "./assets/math-problems-bars.svg",
    "width": 400
   }
  ],
  "revealCredit": "圖片：自製示意圖。",
  "sources": "來源：<a href=\"https://patmcguinness.substack.com/p/inside-the-math-singularity-factory\" target=\"_blank\" rel=\"noopener\">Patrick McGuinness，Inside the Math Singularity Factory，2026/12/7</a>（引用 Damon Binder〈Quantifying the Mathocalypse〉的排名與統計）",
  "jumps": []
 },
 {
  "type": "question",
  "id": 26,
  "stage": "第二階段　生活資安",
  "title": "群組裡多了一個記者",
  "scene": "<p>2025 年 3 月，美國高層在加密通訊軟體 Signal 的群組裡討論空襲葉門。空襲前幾小時，《大西洋》雜誌總編輯發現自己也在群組裡，全程看得一清二楚。問題出在哪裡？</p>",
  "images": [
   {
    "src": "./assets/signal-group-schematic.svg",
    "width": 400
   }
  ],
  "credit": "圖片：自製示意圖。",
  "options": {
   "A": "加密正常運作，只是群組裡加錯了人。",
   "B": "Signal 的端對端加密被人破解了。"
  },
  "notes": {},
  "answer": "A",
  "reason": "端對端加密只保證「群組外的人」看不到。把記者拉進群組，等於把鑰匙親手交給他，就像第 10 題東東把信交給了假郵差。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://www.pbs.org/newshour/show/top-trump-officials-accidentally-texted-u-s-war-plans-to-journalist-jeffrey-goldberg\" target=\"_blank\" rel=\"noopener\">PBS NewsHour</a>、<a href=\"https://www.militarytimes.com/news/pentagon-congress/2025/03/24/top-trump-officials-accidentally-shared-war-plans-with-media/\" target=\"_blank\" rel=\"noopener\">Military Times</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 27,
  "stage": "第二階段　生活資安",
  "title": "少打一個字母",
  "scene": "<p>美軍的電子郵件網域是 .mil。寄件人只要少打一個 i，打成 .ml，信會寄到哪裡？</p><ul><li>正確：<code>john.smith@army.mil</code></li><li>打錯：<code>john.smith@army.ml</code></li></ul>",
  "images": [],
  "credit": "",
  "options": {
   "A": "被美國國防部的伺服器自動攔下來。",
   "B": "寄到非洲國家馬利（Mali）的網域。"
  },
  "notes": {},
  "answer": "B",
  "reason": ".ml 是馬利的國家網域，光 2023 年上半年就誤收約 11.7 萬封美軍信件，裡面有行程、稅務文件，甚至密碼。加密再強，也擋不住寄件人打錯字。",
  "revealImages": [
   {
    "src": "./assets/mali-orthographic.svg",
    "width": 300
   },
   {
    "src": "./assets/mali-flag.svg",
    "width": 150
   }
  ],
  "revealCredit": "圖片：Wikimedia Commons，<a href=\"https://commons.wikimedia.org/wiki/File:Mali_(orthographic_projection).svg\" target=\"_blank\" rel=\"noopener\">Mali (orthographic projection)</a>、<a href=\"https://commons.wikimedia.org/wiki/File:Flag_of_Mali.svg\" target=\"_blank\" rel=\"noopener\">Flag of Mali</a>，皆為 public domain。",
  "sources": "來源：<a href=\"https://www.defensenews.com/pentagon/2023/07/17/sensitive-us-military-info-exposed-in-accidental-emails-to-mali/\" target=\"_blank\" rel=\"noopener\">Defense News，2023/7/17</a>、<a href=\"https://www.theregister.com/2023/07/18/us_military_mali_email_typos/\" target=\"_blank\" rel=\"noopener\">The Register，2023/7/18</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 28,
  "stage": "第二階段　生活資安",
  "title": "忘記密碼？",
  "scene": "<p>你按了「忘記密碼」，網站寄來一封信：「您的密碼是 abc123」。這代表什麼？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "網站手上有你的密碼，一外洩就全曝光。",
   "B": "網站很貼心，幫你保管好密碼，方便找回。"
  },
  "notes": {},
  "answer": "A",
  "reason": "正常的網站只存密碼的「指紋」（hash），連網站自己都不知道你的密碼，只能讓你重設。它寄得出原密碼，就代表它手上有你的密碼。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 29,
  "stage": "第二階段　生活資安",
  "title": "聽聲音猜密碼",
  "scene": "<p>研究人員先錄下一台筆電每個鍵的聲音，教 AI 分辨。之後只要把手機放在旁邊錄下打字聲，AI 能猜對幾成按鍵？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "約 10%",
   "B": "約 95%"
  },
  "notes": {},
  "answer": "B",
  "reason": "每個鍵的聲音都有些微差異，不看螢幕、不裝程式，光聽聲音就能偷密碼，這叫 side-channel attack（旁通道攻擊）；透過 Zoom 錄音也有 93%。防禦：用密碼管理器自動填入，或加上多因素驗證。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://arxiv.org/abs/2308.01074\" target=\"_blank\" rel=\"noopener\">Harrison, Toreini &amp; Mehrnezhad，2023（arXiv）</a>、<a href=\"https://www.schneier.com/blog/archives/2023/08/using-machine-learning-to-detect-keystrokes.html\" target=\"_blank\" rel=\"noopener\">Schneier on Security，2023/8</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 30,
  "stage": "第二階段　生活資安",
  "title": "密碼在哪裡？",
  "scene": "<p>2018 年 1 月，夏威夷緊急管理署誤發「飛彈來襲，這不是演習」警報。幾天後，網友從一張辦公室舊照片裡找到了系統密碼。密碼在哪裡？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "貼在螢幕上的便利貼。",
   "B": "存在桌面上一個叫「密碼.txt」的檔案。"
  },
  "notes": {},
  "answer": "A",
  "reason": "管理署證實那是內部系統的真密碼。前面這些加密、簽章、憑證再強，最後一道防線還是人（human factor）。",
  "revealImages": [
   {
    "src": "./assets/postit-password-schematic.svg",
    "width": 400
   }
  ],
  "revealCredit": "圖片：自製示意圖。",
  "sources": "來源：<a href=\"https://www.hawaiinewsnow.com/story/37279882/yes-that-is-a-password-stuck-to-a-screen-at-hawaiis-emergency-management-hq?outputType=amp\" target=\"_blank\" rel=\"noopener\">Hawaii News Now</a>、<a href=\"https://news.sophos.com/en-us/2018/01/18/yes-hawaii-emergency-management-stuck-a-password-on-a-sticky-note/\" target=\"_blank\" rel=\"noopener\">Sophos News，2018/1/18</a>",
  "jumps": []
 },
 {
  "type": "end"
 }
];
