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
   "A": "再見面一次，當面約好新規則。",
   "B": "用舊暗號把新規則寫進信裡寄過去，省得見面。"
  },
  "notes": {},
  "answer": "A",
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
    "label": "延伸：第 16 題",
    "target": 16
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
  "title": "西西盯著信箱",
  "scene": "<p>西西放棄破暗號，改盯著東東家的信箱。他發現東東每天傍晚都寄信。</p><p>西西一封也沒讀懂，卻已經知道每天傍晚是送信時間。<br>這個發現為東東帶來了什麼風險？</p>",
  "images": [
   {
    "src": "./assets/story-08-every-evening.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "西西讀懂了信的內容（release of message contents）。",
   "B": "西西摸清了送信規律，能在傍晚埋伏攔信（traffic analysis）。"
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
  "id": 9,
  "stage": "第二幕　西西的反擊",
  "title": "傍晚來了一個郵差",
  "scene": "<p>於是西西趁傍晚扮成郵差，在東東家門口收信。東東沒有起疑，把信交了出去。西西雖然讀不懂，但這封信再也沒有送到東東醬手上。這次的問題出在哪裡？</p>",
  "images": [
   {
    "src": "./assets/story-09-fake-postman.svg",
    "width": 400
   }
  ],
  "credit": "",
  "options": {
   "A": "暗號不夠強。",
   "B": "東東把信交給了假郵差。"
  },
  "notes": {},
  "answer": "B",
  "reason": "暗號再強，人被騙了就破功，這叫 social engineering。信送不到，破壞的是 availability。",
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
  "id": 10,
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
  "id": 11,
  "stage": "第三幕　村長登場",
  "title": "箱子被掉包了",
  "scene": "<p>西西半夜把村口的箱子換成自己的。</p><p>東東拿了箱子、鎖好信，西西攔下來打開，不只看完，還把「我喜歡你」改成「我討厭你」，再放進東東醬真正的箱子鎖回去。</p><p>東東和東東醬都以為自己在跟對方說話。這是什麼攻擊？</p>",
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
  "id": 12,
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
   "B": "對方說自己是村長、穿得也像，就相信。"
  },
  "notes": {},
  "answer": "A",
  "reason": "讓可信的第三方保管箱子，這是 public-key authority。但信任要有起點，事先確認過的真村長就是 trust anchor。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 13,
  "stage": "第三幕　村長登場",
  "title": "鑰匙被偷了",
  "scene": "<p>東東醬的鑰匙被偷了，可是已經有村民從村長那裡拿走她的舊箱子。該怎麼辦？</p>",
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
  "id": 14,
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
   "A": "比對信尾的署名和筆跡。",
   "B": "東東用只有他有的印章蓋印，東東醬拿村長作證過的印模比對。"
  },
  "notes": {},
  "answer": "B",
  "reason": "署名和筆跡都能模仿。用自己的 private key 簽、別人用 public key 驗，這就是 digital signature。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "",
  "jumps": []
 },
 {
  "type": "question",
  "id": 15,
  "stage": "第三幕　村長登場",
  "title": "東東約會邀請結果",
  "scene": "<p>信終於安全送到，東東醬也確認是東東寫的。她會怎麼回覆？</p>",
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
  "text": "<p>第 16–25 題：生活中的資安選擇題。</p>"
 },
 {
  "type": "question",
  "id": 16,
  "stage": "第二階段　生活資安",
  "title": "演算法也會",
  "scene": "<p>接續 <a href=\"#\" data-jump=\"6\">第 6 題</a>：暴力破解要一個一個試，但聰明的演算法可以走捷徑。以質數分解（RSA 的安全基礎）為例，n 是數字的 bit 數：</p><ul><li><strong>直接試除</strong>：從 2 開始一個一個除，最多試到 \\(\\sqrt{N}\\)，約 \\(2^{n/2}\\) 次，是指數時間。</li><li><strong>General Number Field Sieve（1990 年代）</strong>：經典電腦目前最快的方法，約 \\(\\exp\\!\\big(1.92\\,(\\ln N)^{1/3}(\\ln\\ln N)^{2/3}\\big)\\)，是次指數時間，比試除快得多。</li></ul><p>因為有這種捷徑，要達到同樣的安全強度，RSA 的 key 該比 AES 長還是短？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "差不多長，都是 128 bit 左右。",
   "B": "長很多，RSA 要約 3072 bit 才抵得上 AES-128。"
  },
  "notes": {},
  "answer": "B",
  "reason": "AES 沒有捷徑，只能暴力試；RSA 被 GNFS 抄了近路，只好靠更長的 key 補回來。",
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
  "id": 17,
  "stage": "第二階段　生活資安",
  "title": "量子電腦來了，誰先倒？",
  "scene": "<p>上一題的捷徑還要次指數時間，量子電腦則更進一步：</p><ul><li><strong>Shor's algorithm</strong>：質數分解變成多項式時間，約 \\(O(n^3)\\)。</li><li><strong>Google 的估計</strong>：2019 年 Gidney 與 Ekerå 估計，要 2,000 萬個 qubit 跑 8 小時；2025 年 Gidney 降到不到 100 萬個 qubit、一週內就能分解 RSA-2048。</li><li><strong>Grover's algorithm</strong>：一般搜尋只能從 \\(N\\) 次縮成 \\(\\sqrt{N}\\) 次，128 bit 的 key 等於剩下 64 bit 的強度。</li></ul><p>真正夠大的量子電腦出現後，哪一個比較危險？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "RSA（靠質數分解很難）",
   "B": "AES-128（靠 key 多到試不完）"
  },
  "notes": {
   "A": "HTTPS、金融通訊"
  },
  "answer": "A",
  "reason": "Shor 讓 RSA 直接失效。AES 只被 Grover 砍掉一半的 bit 數，換成 256 bit 就好。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://arxiv.org/abs/1905.09749\" target=\"_blank\" rel=\"noopener\">Gidney &amp; Ekerå 2019</a>、<a href=\"https://arxiv.org/abs/2505.15917\" target=\"_blank\" rel=\"noopener\">Gidney 2025</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 18,
  "stage": "第二階段　生活資安",
  "title": "跑步紀錄洩漏了什麼",
  "scene": "<p>接續 <a href=\"#\" data-jump=\"8\">第 8 題</a>：西西沒讀懂信，光看送信規律就猜出很多事。下面哪一件真實事件，洩密的也不是內容，而是規律？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "二戰時，盟軍破解德軍的 Enigma 密碼機，讀到了電報內容。",
   "B": "2018 年，運動 App Strava 公開跑步熱點圖，士兵的晨跑路線畫出了海外軍事基地的位置。"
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
  "id": 19,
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
   "A": "伊拉克入侵科威特，波斯灣戰爭開打。",
   "B": "什麼也沒發生，只是員工聚餐。"
  },
  "notes": {},
  "answer": "A",
  "reason": "加班叫披薩，披薩量就洩漏了「今晚有大事」，這就是 metadata。現在還有 X 帳號 @PenPizzaReport 用 Google Maps 人潮追蹤五角大廈附近的披薩店；不過五角大廈否認，也有分析師認為這只是巧合，聽聽就好。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://en.wikipedia.org/wiki/Pentagon_pizza_theory\" target=\"_blank\" rel=\"noopener\">Wikipedia：Pentagon pizza theory</a>、<a href=\"https://www.euronews.com/2025/06/06/what-is-the-pentagon-pizza-theory-eating-away-at-the-internet\" target=\"_blank\" rel=\"noopener\">Euronews，2025</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 20,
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
    "width": 400
   }
  ],
  "credit": "圖片：比特幣標誌 <a href=\"https://commons.wikimedia.org/wiki/File:Bitcoin_logo_clean.svg\" target=\"_blank\" rel=\"noopener\">Bitcoin logo clean</a>，CC0；價格線為自製示意圖。",
  "options": {
   "A": "有人用量子電腦破解了比特幣的簽章，把錢偷走了。",
   "B": "NSA 呼籲加速換成後量子密碼，市場擔心比特幣用的橢圓曲線簽章（ECC）將來會被破解。"
  },
  "notes": {},
  "answer": "B",
  "reason": "12 月 2 日，美國國家安全局（NSA，National Security Agency）、網路安全暨基礎設施安全局（CISA）和白宮國家網路總監辦公室（ONCD）發出聲明，要求加速改用後量子密碼；Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracle 也聯名支持。到目前為止沒有人真的破解比特幣。比特幣靠 ECC 數位簽章證明「錢是你的」，而 Shor's algorithm 也能破 ECC；2026 年 3 月 Google 估計不到 50 萬個 qubit 就夠。光是「將來可能被破」，就足以讓市場恐慌。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance\" target=\"_blank\" rel=\"noopener\">The Record：NSA／CISA／ONCD 聲明</a>、<a href=\"https://www.valuewalk.com/amazon-apple-openai-nsa-post-quantum-cryptography-statement/\" target=\"_blank\" rel=\"noopener\">ValueWalk：科技公司聯名</a>、<a href=\"https://www.cnbc.com/2026/12/03/bitcoin-btc-crypto-quantum-security-risks.html\" target=\"_blank\" rel=\"noopener\">CNBC，2026/12/3</a>、<a href=\"https://coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk\" target=\"_blank\" rel=\"noopener\">CoinDesk，2026/12/3</a>、<a href=\"https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/\" target=\"_blank\" rel=\"noopener\">Google Research，2026/3</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 21,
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
  "reason": "Anthropic 的數學家 Levent Alpöge 與 Claude 一起完成，Lean FRO 與 Mathlib 團隊聯合認證證明正確，MIT 的數學家也獨立重新檢查過。質數是 RSA 的基礎，但證明黎曼猜想不等於能分解質數，RSA 不會因此被破。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/\" target=\"_blank\" rel=\"noopener\">Scientific American</a>、<a href=\"https://www.washingtonpost.com/technology/2026/11/20/using-anthropic-ai-mathematician-claims-have-solved-riemann-hypothesis/\" target=\"_blank\" rel=\"noopener\">Washington Post，2026/11/20</a>、<a href=\"https://www.science.org/content/article/ai-may-have-solved-math-s-greatest-mystery-can-humans-understand-answer\" target=\"_blank\" rel=\"noopener\">Science</a>、<a href=\"https://gigazine.net/gsc_news/en/20261203-riemann-hypothesis-prize/\" target=\"_blank\" rel=\"noopener\">GIGAZINE：Clay 獎金審議</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 22,
  "stage": "第二階段　生活資安",
  "title": "掛谷猜想",
  "scene": "<p>2025 年，王虹與 Joshua Zahl 用上百頁的論文證明了三維的情況，王虹也因此拿下 2026 年菲爾茲獎。三個月後的 2026 年 10 月，OpenAI 宣稱它的 AI 證明了什麼？</p>",
  "images": [
   {
    "src": "./assets/kakeya-needle.gif",
    "width": 250
   }
  ],
  "credit": "圖片：Claudio Rocchini，<a href=\"https://commons.wikimedia.org/wiki/File:Kakeya_needle.gif\" target=\"_blank\" rel=\"noopener\">Kakeya needle</a>，CC BY 2.5。",
  "options": {
   "A": "所有維度的掛谷猜想，一次全部解決。",
   "B": "四維的掛谷猜想，再往上推進一維。"
  },
  "notes": {},
  "answer": "A",
  "reason": "OpenAI 宣稱模型證明了 local smoothing conjecture，所有維度的掛谷猜想會跟著成立，還附上 Lean 證明。人類花了幾十年才做到三維，AI 號稱一口氣做完。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://www.quantamagazine.org/hong-wang-wins-2026-fields-medal-the-third-woman-ever-20260723/\" target=\"_blank\" rel=\"noopener\">Quanta：Hong Wang Wins 2026 Fields Medal</a>、<a href=\"https://cryptobriefing.com/openai-proves-local-smoothing-conjecture/\" target=\"_blank\" rel=\"noopener\">Crypto Briefing：OpenAI local smoothing</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 23,
  "stage": "第二階段　生活資安",
  "title": "群組裡多了一個記者",
  "scene": "<p>2025 年 3 月，美國國安顧問在加密通訊軟體 Signal 開了一個群組，和國防部長等高層討論空襲葉門的計畫。空襲前幾個小時，《大西洋》雜誌總編輯發現，自己也在這個群組裡，全程看得一清二楚。問題出在哪裡？</p>",
  "images": [
   {
    "src": "./assets/signal-group-schematic.svg",
    "width": 400
   }
  ],
  "credit": "圖片：自製示意圖。",
  "options": {
   "A": "加密正常運作，只是群組裡加錯了人。",
   "B": "Signal 的端對端加密被破解了。"
  },
  "notes": {},
  "answer": "A",
  "reason": "端對端加密只保證「群組外的人」看不到。把記者拉進群組，等於把鑰匙親手交給他，就像第 9 題東東把信交給了假郵差。",
  "revealImages": [],
  "revealCredit": "",
  "sources": "來源：<a href=\"https://www.pbs.org/newshour/show/top-trump-officials-accidentally-texted-u-s-war-plans-to-journalist-jeffrey-goldberg\" target=\"_blank\" rel=\"noopener\">PBS NewsHour</a>、<a href=\"https://www.militarytimes.com/news/pentagon-congress/2025/03/24/top-trump-officials-accidentally-shared-war-plans-with-media/\" target=\"_blank\" rel=\"noopener\">Military Times</a>",
  "jumps": []
 },
 {
  "type": "question",
  "id": 24,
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
  "reason": ".ml 是馬利的國家網域。管理這個網域的荷蘭商人說，這種誤寄持續了快十年，光是 2023 年上半年就收到約 11.7 萬封，裡面有軍官的行程、稅務文件，甚至密碼。加密和系統再強，也擋不住寄件人打錯字。",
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
  "id": 25,
  "stage": "第二階段　生活資安",
  "title": "密碼在哪裡？",
  "scene": "<p>2018 年 1 月，夏威夷緊急管理署的員工在下拉選單點錯一個選項，全州手機收到「飛彈來襲，這不是演習」的假警報。幾天後，網友翻出美聯社 2017 年拍的管理署辦公室照片，在裡面找到了系統密碼。密碼在哪裡？</p>",
  "images": [],
  "credit": "",
  "options": {
   "A": "貼在螢幕上的便利貼。",
   "B": "存在桌面上一個叫「密碼.txt」的檔案。"
  },
  "notes": {},
  "answer": "A",
  "reason": "管理署發言人證實，那是內部系統的真密碼。前面 24 題的加密、簽章、憑證再強，最後一道防線還是人。",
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
