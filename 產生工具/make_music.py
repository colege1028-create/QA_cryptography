"""用程式合成倒數音樂與時間到音效（自製，沒有版權問題），輸出 mp3 到 repo 的 audio/。
需要 lame（brew install lame），不需要其他套件。用法：python3 make_music.py

- 三首背景音樂都是整數小節、可以無縫循環（殘響尾巴會折回開頭），倒數比歌長時接著重播不會有空隙。
- 時間到音效約 5 秒，鈴聲下行三音後收在和弦上。
- 想調整：改下面各曲的速度（bpm）、和弦進行或旋律，再重新執行；之後記得執行 build_playlist.py。"""
import array, math, os, random, struct, subprocess, tempfile, wave

SR = 32000
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(REPO, "audio")
rng = random.Random(20261209)


def mtof(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def zeros(n):
    return array.array("d", bytes(8 * n))


# ── 樂器：每個函式回傳一段 float 樣本 ──
def env_ar(n, attack, release_s=None):
    a = max(1, int(attack * SR))
    r = int(release_s * SR) if release_s else 0
    return [min(1.0, i / a) * (1.0 if not r or i < n - r else max(0.0, (n - i) / r)) for i in range(n)]


def pluck(f, dur, decay=0.996, soft=0.5):
    """Karplus–Strong 撥弦：像木吉他或撥奏弦樂。"""
    N = max(2, int(SR / f))
    buf = [rng.uniform(-1, 1) for _ in range(N)]
    for _ in range(2):  # 先把雜訊磨圓，聲音比較柔
        buf = [buf[i] * (1 - soft) + buf[i - 1] * soft for i in range(N)]
    total = int(dur * SR)
    out = [0.0] * total
    idx = 0
    for i in range(total):
        a = buf[idx]
        nxt = idx + 1 if idx + 1 < N else 0
        buf[idx] = decay * 0.5 * (a + buf[nxt])
        out[i] = a
        idx = nxt
    fade = min(total, int(0.02 * SR))
    for i in range(fade):
        out[total - 1 - i] *= i / fade
    return out


def bell(f, dur, bright=1.0):
    """鐘琴：幾個不完全諧和的泛音，各自衰減。"""
    parts = [(1.0, 1.0, 1.6), (2.0, 0.45 * bright, 2.4), (3.01, 0.22 * bright, 3.5), (4.2, 0.12 * bright, 5.0)]
    n = int(dur * SR)
    out = [0.0] * n
    for ratio, amp, k in parts:
        w = 2 * math.pi * f * ratio / SR
        for i in range(n):
            out[i] += amp * math.sin(w * i) * math.exp(-k * i / SR / dur * 2.2)
    a = int(0.004 * SR)
    for i in range(min(a, n)):
        out[i] *= i / a
    return out


def sine_bass(f, dur, attack=0.006, release=0.08):
    n = int(dur * SR)
    w = 2 * math.pi * f / SR
    e = env_ar(n, attack, release)
    return [e[i] * (math.sin(w * i) + 0.18 * math.sin(2 * w * i)) for i in range(n)]


def saw_lp(f, dur, cutoff, attack=0.004, release=0.05):
    """鋸齒波加一階低通：電子琶音、弦樂墊底。"""
    n = int(dur * SR)
    e = env_ar(n, attack, release)
    a = 1 - math.exp(-2 * math.pi * cutoff / SR)
    ph, y, out = 0.0, 0.0, [0.0] * n
    inc = f / SR
    for i in range(n):
        ph += inc
        if ph >= 1:
            ph -= 1
        y += a * ((2 * ph - 1) - y)
        out[i] = y * e[i]
    return out


def pad(notes, dur, cutoff=1200, attack=0.6, release=0.8):
    n = int(dur * SR)
    out = [0.0] * n
    for m in notes:
        for det in (-0.08, 0.08):
            s = saw_lp(mtof(m + det), dur, cutoff, attack, release)
            for i in range(n):
                out[i] += s[i] / (2 * len(notes))
    return out


def kick(dur=0.32):
    n = int(dur * SR)
    out, ph = [0.0] * n, 0.0
    for i in range(n):
        t = i / SR
        f = 45 + 85 * math.exp(-t * 28)
        ph += 2 * math.pi * f / SR
        out[i] = math.sin(ph) * math.exp(-t * 11)
    return out


def hat(dur=0.05, tone=0.0):
    n = int(dur * SR)
    out, prev = [0.0] * n, 0.0
    for i in range(n):
        x = rng.uniform(-1, 1)
        out[i] = (x - prev) * math.exp(-i / SR / dur * 5)
        prev = x
    return out


def clap(dur=0.18):
    n = int(dur * SR)
    out, y = [0.0] * n, 0.0
    a = 1 - math.exp(-2 * math.pi * 1800 / SR)
    for i in range(n):
        y += a * (rng.uniform(-1, 1) - y)
        t = i / SR
        burst = 1.0 if (t % 0.011) < 0.006 or t > 0.03 else 0.3
        out[i] = y * burst * math.exp(-t * 22) * 3
    return out


def tick(f, dur=0.04):
    """時鐘滴答：短促的木魚聲。"""
    n = int(dur * SR)
    w = 2 * math.pi * f / SR
    return [(math.sin(w * i) + 0.3 * rng.uniform(-1, 1) * math.exp(-i / SR * 400)) * math.exp(-i / SR * 120) for i in range(n)]


def timpani(f, dur=1.4):
    n = int(dur * SR)
    out, ph = [0.0] * n, 0.0
    for i in range(n):
        t = i / SR
        ph += 2 * math.pi * f * (1 + 0.15 * math.exp(-t * 20)) / SR
        out[i] = (math.sin(ph) + 0.4 * math.sin(1.5 * ph)) * math.exp(-t * 3.2) + 0.25 * rng.uniform(-1, 1) * math.exp(-t * 40)
    return out


# ── 混音 ──
class Mix:
    def __init__(self, seconds, tail=3.0):
        self.n = int(seconds * SR)
        self.L = zeros(self.n + int(tail * SR))
        self.R = zeros(self.n + int(tail * SR))

    def add(self, t, samples, gain=1.0, pan=0.0):
        s0 = int(t * SR)
        gl = gain * math.cos((pan + 1) * math.pi / 4)
        gr = gain * math.sin((pan + 1) * math.pi / 4)
        L, R, N = self.L, self.R, len(self.L)
        for i, x in enumerate(samples):
            j = s0 + i
            if j >= N:
                break
            L[j] += x * gl
            R[j] += x * gr

    def reverb(self, wet=0.22, room=0.8):
        for ch, spread in ((self.L, 0), (self.R, 23)):
            out = zeros(len(ch))
            for d in (0.0297, 0.0371, 0.0411, 0.0437):
                dl = int(d * SR) + spread
                buf, idx, lp = [0.0] * dl, 0, 0.0
                for i in range(len(ch)):
                    y = buf[idx]
                    lp = lp * 0.6 + y * 0.4  # 回授裡加低通，殘響比較暖
                    buf[idx] = ch[i] + lp * room
                    idx = idx + 1 if idx + 1 < dl else 0
                    out[i] += y
            for d, g in ((0.005, 0.7), (0.0017, 0.7)):
                dl = int(d * SR) + spread // 4
                buf, idx = [0.0] * dl, 0
                for i in range(len(out)):
                    b = buf[idx]
                    y = -g * out[i] + b
                    buf[idx] = out[i] + g * y
                    idx = idx + 1 if idx + 1 < dl else 0
                    out[i] = y
            for i in range(len(ch)):
                ch[i] += wet * out[i] / 4

    def render(self, loop, rms_target=0.11):
        L, R, n = self.L, self.R, self.n
        if loop:  # 尾巴折回開頭，循環時無縫
            for i in range(len(L) - n):
                L[i % n] += L[n + i]
                R[i % n] += R[n + i]
            L, R = L[:n], R[:n]
        # 響度用濾掉 200 Hz 以下的訊號估算：教室和筆電喇叭幾乎放不出低頻，這樣各曲聽起來才一樣大聲
        a = math.exp(-2 * math.pi * 200 / SR)
        hp_prev_x = hp_y = 0.0
        acc = 0.0
        for l, r in zip(L, R):
            x = (l + r) / 2
            hp_y = a * (hp_y + x - hp_prev_x)
            hp_prev_x = x
            acc += hp_y * hp_y
        rms = math.sqrt(acc / len(L)) or 1
        k = rms_target / rms
        norm = math.tanh(1.3)
        return [0.92 * math.tanh(1.3 * x * k) / norm for x in L], [0.92 * math.tanh(1.3 * x * k) / norm for x in R]


def save_mp3(name, title, L, R):
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "x.wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(b"".join(struct.pack("<hh", int(max(-1, min(1, a)) * 32767), int(max(-1, min(1, b)) * 32767)) for a, b in zip(L, R)))
        out = os.path.join(AUDIO, name)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        subprocess.run(["lame", "--quiet", "-b", "128", "--tt", title, "--ta", "密碼學期末團康 第 C 組", wav, out], check=True)
    print(f"{name}：{len(L) / SR:.1f} 秒")


# 和弦：(低音, [和弦音])
CH = {
    "C": (36, [60, 64, 67]), "G": (43, [59, 62, 67]), "Am": (45, [57, 60, 64]), "F": (41, [57, 60, 65]),
    "Dm": (38, [62, 65, 69]), "Bb": (46, [58, 62, 65]), "Gm": (43, [58, 62, 67]), "A": (45, [57, 61, 64]),
}


def village():
    """01 村莊散步：C 大調、100 bpm，木吉他琶音加鐘琴旋律。"""
    bpm, bars = 100, 16
    beat = 60 / bpm
    bar = 4 * beat
    m = Mix(bars * bar)
    prog = ["C", "G", "Am", "F", "C", "G", "F", "C", "Am", "F", "C", "G", "F", "G", "C", "C"]
    pattern = [0, 1, 2, 3, 2, 1, 3, 1]
    for b, name in enumerate(prog):
        root, tones = CH[name]
        arp = tones + [tones[0] + 12]
        for k, p in enumerate(pattern):
            t = b * bar + k * beat / 2
            m.add(t, pluck(mtof(arp[p]), 1.1, 0.995), 0.34, pan=-0.35 if k % 2 else 0.35)
        m.add(b * bar, sine_bass(mtof(root + 12), beat * 1.9), 0.20)
        m.add(b * bar + 2 * beat, sine_bass(mtof(root + 19), beat * 1.9), 0.15)
        for k in range(4):
            m.add(b * bar + k * beat + beat / 2, hat(0.04), 0.05, pan=0.5)
        m.add(b * bar, kick(), 0.12)
        m.add(b * bar + 2 * beat, kick(), 0.08)
    melody = [  # (小節, 拍, 音, 拍數)
        (0, 0, 76, 2), (0, 2, 79, 1), (0, 3, 76, 1), (1, 0, 74, 3), (2, 0, 72, 1), (2, 1, 74, 1), (2, 2, 76, 2), (3, 0, 72, 3),
        (4, 0, 76, 1), (4, 1, 79, 1), (4, 2, 81, 2), (5, 0, 79, 3), (6, 0, 81, 1), (6, 1, 79, 1), (6, 2, 76, 1), (6, 3, 74, 1), (7, 0, 72, 3),
        (8, 0, 81, 2), (8, 2, 79, 2), (9, 0, 77, 2), (9, 2, 81, 2), (10, 0, 79, 2), (10, 2, 76, 2), (11, 0, 74, 3),
        (12, 0, 77, 1), (12, 1, 76, 1), (12, 2, 74, 2), (13, 0, 74, 1), (13, 1, 76, 1), (13, 2, 79, 2), (14, 0, 76, 2), (14, 2, 74, 2), (15, 0, 72, 4),
    ]
    for b, bt, note, ln in melody:
        m.add(b * bar + bt * beat, bell(mtof(note), max(0.8, ln * beat * 1.2), 0.8), 0.30, pan=0.1)
    m.reverb(0.25)
    return m.render(loop=True)


def hacker():
    """02 駭客思考：A 小調、120 bpm，電子琶音、低音與鼓組，前 4 小節大鼓減半當前奏。"""
    bpm, bars = 120, 16
    beat = 60 / bpm
    bar = 4 * beat
    m = Mix(bars * bar)
    prog = ["Am", "F", "C", "G"] * 4
    order = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 2, 3]
    for b, name in enumerate(prog):
        root, tones = CH[name]
        arp = [tones[0], tones[1], tones[2], tones[0] + 12, tones[1] + 12]
        cutoff = 900 + 1500 * (0.5 - 0.5 * math.cos(2 * math.pi * b / 8))  # 8 小節一個濾波起伏
        for k in range(16):
            t = b * bar + k * beat / 4
            m.add(t, saw_lp(mtof(arp[order[k]]), beat / 4 * 0.9, cutoff), 0.20, pan=0.3 * math.sin(k))
        for k in range(8):
            m.add(b * bar + k * beat / 2, sine_bass(mtof(root + 12 if root < 40 else root), beat / 2 * 0.85, release=0.03), 0.22)
        m.add(b * bar, pad(tones, bar, 900), 0.30)
        for k in range(4):
            m.add(b * bar + k * beat, kick(), 0.45 if b >= 4 else 0.22)
            m.add(b * bar + k * beat + beat / 2, hat(0.05), 0.10, pan=0.4)
        if b >= 8:
            m.add(b * bar + beat, clap(), 0.16, pan=-0.1)
            m.add(b * bar + 3 * beat, clap(), 0.16, pan=-0.1)
    m.reverb(0.18)
    return m.render(loop=True)


def countdown():
    """03 倒數滴答：D 小調、96 bpm，時鐘滴答、撥奏與定音鼓，後半加快的細碎節奏增加緊張感。"""
    bpm, bars = 96, 16
    beat = 60 / bpm
    bar = 4 * beat
    m = Mix(bars * bar)
    prog = ["Dm", "Bb", "Gm", "A"] * 4
    motif = [0, 2, 1, 2, 0, 2, 1, 3]
    for b, name in enumerate(prog):
        root, tones = CH[name]
        arp = tones + [tones[0] + 12]
        for k in range(8):
            t = b * bar + k * beat / 2
            m.add(t, tick(1650 if k % 2 == 0 else 1150), 0.16 if k % 2 == 0 else 0.11, pan=0.25 if k % 2 == 0 else -0.25)
            m.add(t, pluck(mtof(arp[motif[k]] - 12), 0.45, 0.985, 0.3), 0.26, pan=-0.2)
        for k in range(4):
            m.add(b * bar + k * beat, sine_bass(mtof(root + 12), beat * 0.5, release=0.05), 0.20)
        if b >= 4:
            m.add(b * bar, pad([x - 12 for x in tones], bar, 700, 0.8, 0.6), 0.32)
        if b % 4 == 0:
            m.add(b * bar, timpani(mtof(root)), 0.40)
        if b >= 8:
            for k in range(16):
                m.add(b * bar + k * beat / 4, hat(0.03), 0.05 + 0.03 * (k % 4 == 2), pan=0.5)
    m.reverb(0.20)
    return m.render(loop=True)


def time_up():
    """時間到：鐘聲下行三音，收在 C 大三和弦，約 5 秒自然消失。"""
    m = Mix(5.2, tail=0.5)
    for k, note in enumerate((79, 76, 72)):
        m.add(k * 0.26, bell(mtof(note), 1.4, 1.0), 0.55, pan=(-0.3, 0, 0.3)[k])
    for note, pan in ((72, -0.3), (76, 0.0), (79, 0.3), (84, 0.1)):
        m.add(0.85, bell(mtof(note), 3.6, 0.9), 0.30, pan=pan)
    m.add(0.85, sine_bass(mtof(48), 3.0, 0.01, 2.0), 0.30)
    m.reverb(0.30, 0.84)
    L, R = m.render(loop=False, rms_target=0.16)
    fade = int(0.6 * SR)  # 結尾再淡出，避免截斷
    for i in range(fade):
        k = i / fade
        L[-1 - i] *= k
        R[-1 - i] *= k
    return L, R


if __name__ == "__main__":
    save_mp3("01-村莊散步.mp3", "村莊散步", *village())
    save_mp3("02-駭客思考.mp3", "駭客思考", *hacker())
    save_mp3("03-倒數滴答.mp3", "倒數滴答", *countdown())
    save_mp3(os.path.join("end", "時間到.mp3"), "時間到", *time_up())
