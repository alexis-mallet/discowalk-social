"""Sound design for Discowalk reels: ambience per shot + cut whooshes + subtitle ticks + soft pad + end chime.
Usage: python3 mix.py audio.json out.wav   (numpy only)"""
import json, sys, wave
import numpy as np

SR = 44100
rng = np.random.default_rng(11)


def shaped_noise(n, lo, hi, tilt=0.0):
    x = rng.standard_normal(n)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR) + 1
    g = ((f > lo) & (f < hi)).astype(float) * (f / 1000.0) ** tilt
    y = np.fft.irfft(X * g, n)
    return y / (np.abs(y).max() + 1e-9)


def env(n, a, r):
    e = np.ones(n)
    a, r = min(int(a * SR), n), min(int(r * SR), n)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e


def tone(freq, dur, amp=0.3, decay=3.0, harm=(1, 0.5, 0.25)):
    t = np.arange(int(dur * SR)) / SR
    y = sum(h * np.sin(2 * np.pi * freq * (k + 1) * t) for k, h in enumerate(harm))
    return amp * y * np.exp(-decay * t) * env(len(t), 0.005, 0.05)


def amb(kind, n, t0):
    t = (np.arange(n) / SR) + t0
    if kind == 'room':
        return 0.05 * shaped_noise(n, 40, 400, -1.0) + 0.01 * np.sin(2 * np.pi * 50 * t)
    if kind == 'street':
        y = 0.07 * shaped_noise(n, 80, 3000, -0.8)
        for k in np.arange(0, n / SR, 0.42):  # distant hooves
            i = int(k * SR); s = tone(900 + 200 * (int(k / 0.42) % 2), 0.08, 0.05, 60)
            y[i:i + len(s)] += s[:max(0, n - i)]
        return y
    if kind == 'crowd':
        m = shaped_noise(n, 200, 2500, -0.4)
        lfo = 0.6 + 0.4 * np.abs(shaped_noise(n, 2, 8))
        return 0.16 * m * lfo
    if kind == 'cheer':
        return 0.25 * shaped_noise(n, 300, 5000, -0.2) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t))
    if kind in ('wind', 'snow'):
        lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.17 * t + 1)
        return (0.14 if kind == 'wind' else 0.09) * shaped_noise(n, 100, 1400, -1.2) * (0.4 + 0.6 * lfo)
    if kind == 'cave':
        y = 0.05 * shaped_noise(n, 30, 200, -1.5) + 0.02 * np.sin(2 * np.pi * 55 * t)
        for k in np.arange(0.3, n / SR, 1.1):
            i = int(k * SR); s = tone(1400 + 300 * np.sin(k), 0.25, 0.08, 25, (1, 0.2))
            y[i:i + len(s)] += s[:max(0, n - i)]
        return y
    if kind == 'train':
        y = 0.12 * shaped_noise(n, 30, 600, -1.2)
        for k in np.arange(0, n / SR, 0.55):
            i = int(k * SR); s = 0.3 * shaped_noise(int(0.06 * SR), 200, 3000) * np.exp(-np.arange(int(0.06 * SR)) / SR * 50)
            y[i:i + len(s)] += s[:max(0, n - i)]
        return y
    if kind == 'theater':
        return 0.08 * shaped_noise(n, 200, 2000, -0.6) * (0.6 + 0.4 * np.abs(shaped_noise(n, 1, 5)))
    if kind == 'fire':
        y = 0.05 * shaped_noise(n, 60, 800, -1)
        for k in rng.uniform(0, n / SR, int(n / SR * 9)):
            i = int(k * SR); s = 0.25 * shaped_noise(400, 1000, 8000)
            y[i:i + len(s)] += s[:max(0, n - i)] * np.linspace(1, 0, len(s))[:max(0, n - i)]
        return y
    if kind == 'projector':
        y = 0.05 * shaped_noise(n, 60, 800, -1)
        k = (np.sin(2 * np.pi * 18 * t) > 0.6).astype(float)
        return y + 0.05 * k * shaped_noise(n, 1500, 6000)
    if kind == 'silence':
        return np.zeros(n)
    return 0.04 * shaped_noise(n, 40, 400, -1.0)


def S(*arrs):
    m = max(len(a) for a in arrs); o = np.zeros(m)
    for a in arrs: o[:len(a)] += a
    return o


def sfx(kind):
    if kind == 'knock':
        y = np.zeros(int(0.9 * SR))
        for k in (0, 0.22, 0.44):
            s = S(tone(140, 0.15, 0.7, 30, (1, 0.6, 0.3)), 0.3 * shaped_noise(int(0.15 * SR), 300, 2000) * np.exp(-np.arange(int(0.15 * SR)) / SR * 50))
            i = int(k * SR); y[i:i + len(s)] += s
        return y
    if kind == 'stamp':
        n = int(0.3 * SR); return S(0.9 * shaped_noise(n, 40, 1500, -1) * np.exp(-np.arange(n) / SR * 25), tone(70, 0.3, 0.6, 18))
    if kind == 'boom':
        n = int(1.8 * SR); return S(0.9 * shaped_noise(n, 20, 400, -1.5) * np.exp(-np.arange(n) / SR * 3), tone(45, 1.8, 0.8, 3))
    if kind == 'door':
        n = int(0.7 * SR); t = np.arange(n) / SR
        return S(0.18 * np.sin(2 * np.pi * (300 + 200 * t) * t) * np.exp(-t * 3) * shaped_noise(n, 200, 2500), tone(90, 0.3, 0.4, 15))
    if kind == 'steps':
        y = np.zeros(int(1.6 * SR))
        for k in np.arange(0, 1.5, 0.38):
            s = 0.35 * shaped_noise(int(0.08 * SR), 100, 1500, -1) * np.exp(-np.arange(int(0.08 * SR)) / SR * 60)
            i = int(k * SR); y[i:i + len(s)] += s
        return y
    if kind == 'bell':
        return S(tone(523, 2.5, 0.25, 1.5, (1, 0.6, 0.35, 0.2)), tone(784, 2.5, 0.12, 2))
    if kind == 'paper':
        n = int(0.5 * SR); return 0.25 * shaped_noise(n, 1500, 9000) * env(n, 0.05, 0.3)
    if kind == 'crack':
        n = int(0.6 * SR); return 0.7 * shaped_noise(n, 200, 6000, -0.3) * np.exp(-np.arange(n) / SR * 12)
    if kind == 'cheer':
        n = int(2.5 * SR); return 0.35 * shaped_noise(n, 300, 5000, -0.2) * env(n, 0.3, 1.2)
    if kind == 'coin':
        return S(tone(1800, 0.4, 0.25, 10, (1, 0.5)), np.pad(tone(2400, 0.3, 0.2, 12, (1, 0.4)), (int(0.08 * SR), 0)))
    if kind == 'gasp':
        n = int(0.8 * SR); return 0.2 * shaped_noise(n, 300, 3000) * env(n, 0.2, 0.5)
    if kind == 'whoosh':
        n = int(0.5 * SR); t = np.arange(n) / SR
        return 0.18 * shaped_noise(n, 300, 4000, -0.5) * np.sin(np.pi * t / 0.5) ** 2
    if kind == 'clock':
        y = np.zeros(int(2 * SR))
        for k in np.arange(0, 2, 0.5):
            s = tone(2000, 0.04, 0.25, 80); i = int(k * SR); y[i:i + len(s)] += s
        return y
    return np.zeros(10)


def pad(n, root=110.0, mood='tension'):
    t = np.arange(n) / SR
    chord = [1, 1.5, 2.0, 2.378] if mood == 'tension' else [1, 1.25, 1.5, 2.0]
    y = sum(np.sin(2 * np.pi * root * c * t + np.sin(2 * np.pi * 0.2 * t) * 0.3) for c in chord)
    y *= 0.018 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.11 * t))
    pulse = np.zeros(n)
    for k in np.arange(0, n / SR, 0.75):  # soft heartbeat
        s = tone(55, 0.35, 0.10, 10, (1,)); i = int(k * SR); pulse[i:i + len(s)] += s[:max(0, n - i)]
    return y + pulse


def main(src, dst):
    a = json.load(open(src))
    total = a['total']; N = int(total * SR) + SR
    out = np.zeros(N)
    out[:int(a['end'] * SR)] += pad(int(a['end'] * SR), mood=a.get('music', 'tension'))
    for i, s in enumerate(a['shots']):
        st, n = int(s['start'] * SR), int(s['dur'] * SR)
        e = env(n, 0.05, 0.08)
        out[st:st + n] += amb(s['amb'], n, s['start']) * e
        if i > 0:
            w = sfx('whoosh'); j = max(0, st - len(w) // 2); out[j:j + len(w)] += w[:N - j]
        tick = tone(1200, 0.06, 0.06, 60); k = st + int(0.12 * SR); out[k:k + len(tick)] += tick
        for at, kind in s['sfx']:
            x = sfx(kind); k = st + int(at * SR); m = min(len(x), N - k); out[k:k + m] += x[:m]
    # end chime
    k = int(a['end'] * SR)
    for d, f in ((0, 523.25), (0.18, 659.25), (0.36, 783.99), (0.6, 1046.5)):
        x = tone(f, 2.2, 0.16, 2.2, (1, 0.4, 0.15)); j = k + int(d * SR); out[j:j + len(x)] += x[:N - j]
    out = out[:int(total * SR)]
    out = out / (np.abs(out).max() + 1e-9)
    out = np.tanh(out * 2.2) / np.tanh(2.2)
    out *= 0.89 / (np.abs(out).max() + 1e-9)
    st = np.stack([out, np.roll(out, 90)], 1)
    with wave.open(dst, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
