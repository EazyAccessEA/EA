#!/usr/bin/env python3
"""Build one daily-note Short from inventory/social/notes.md and video/figures/note-NN.svg.

Usage: python3 video/make_short.py 03 [--render]
Needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION (source ~/.config/azure-speech.env).
The template is the approved note 11 cut: drawing + quote on the light ground, dissolve to the
black frame, lesson one line at a time, end card (last line, drawing, wordmark, hold, fade).
"""
import json, os, re, shutil, subprocess, sys, urllib.request
from html import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VIDEO = os.path.join(ROOT, "video")
SKELETON = os.path.join(VIDEO, "short-note-11")
VOICE = "en-GB-OllieMultilingualNeural"

# light-ground versions of the dark-board stroke colours
LIGHT = {"#F3F3F1": "#0B0B0C", "#3A3A3E": "#B8B8BC", "#8A8A90": "#5E5E62", 'fill="#141416"': 'fill="#F3F3F1"', 'font-size="14" fill="#E8663A"': 'font-size="14" fill="#A8431F"'}


def note(n):
    txt = open(os.path.join(ROOT, "inventory/social/notes.md")).read()
    m = re.search(rf"^## {n}, (.+?)\n(.*?)(?=^## |\Z)", txt, re.S | re.M)
    if not m:
        sys.exit(f"note {n} not found")
    who, body = m.groups()
    kind, text = re.search(r"^- (Quote|Story)[^:]*: (.+)$", body, re.M).groups()
    text = re.sub(r"\s*\(The answer to.*?\)$", "", text).strip()
    text = re.sub(r'^"', "\u201c", text); text = re.sub(r'"$', "\u201d", text); text = re.sub(r'"(?=\w)', "\u201c", text); text = text.replace('"', "\u201d")
    src = re.search(r"^- Source: (.+)$", body, re.M).group(1)
    ref = re.match(r"as (\d\d)\b", src)
    if ref:  # "Source: as 02" borrows that note's source
        src = re.search(rf"^## {ref.group(1)}, .*?^- Source: (.+?)$", txt, re.S | re.M).group(1)
    year = (re.search(r"\b(1[5-9]\d\d|20\d\d)\b", text) if kind == "Story" else None) or re.search(r"\b(1[5-9]\d\d|20[01]\d)\b", src)
    # a story's own year wins; a source year from 2020 on is a recent reprint or extract, not the event, so it isn't shown
    kind_ = kind
    take = re.search(r"^- Takeaway: (.+)$", body, re.M).group(1).strip()
    return dict(n=n, who=who.strip(), kind=kind, text=text, year=year.group(1) if year else "", takeaway=take)


def sentences(s):
    return [x.strip() for x in re.split(r"(?:(?<=[.!?][\"\u201d])|(?<=[.!?]))\s+(?=[A-Z\"\u201c])", s) if x.strip()]


def lines_for(sentence):
    """A long sentence is shown as two lines at its first comma."""
    if len(sentence.split()) > 9 and "," in sentence:
        a, b = sentence.split(",", 1)
        return [a + ",", b.strip()]
    return [sentence]


def voice(d, out):
    region, key = os.environ["AZURE_SPEECH_REGION"], os.environ["AZURE_SPEECH_KEY"]
    s = sentences(d["takeaway"])
    name = escape(f"{d['who']}, {d['year']}." if d["year"] else f"{d['who']}.")
    body = f'{name} <break time="800ms"/> {escape(d["text"])} <break time="1200ms"/> What we learn from this. <break time="800ms"/> '
    body += ' <break time="700ms"/> '.join(escape(x) for x in s)
    ssml = f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB"><voice name="{VOICE}">{body}</voice></speak>'
    req = urllib.request.Request(
        f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1", data=ssml.encode(),
        headers={"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml",
                 "X-Microsoft-OutputFormat": "audio-48khz-192kbitrate-mono-mp3", "User-Agent": "eazy-shorts"})
    open(out, "wb").write(urllib.request.urlopen(req).read())
    return 3 + len(s)  # segments: name, text, label, sentences


def segments(mp3, count):
    """Start time of each spoken segment: split at the (count-1) longest pauses."""
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", mp3, "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    gaps = [(e - s, s, e) for s, e in zip(st, en) if s > 0.3]
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3],
                               capture_output=True, text=True).stdout)
    gaps = [g for g in gaps if g[2] < dur - 0.05]
    cuts = sorted(sorted(gaps, reverse=True)[: count - 1], key=lambda g: g[1])
    if len(cuts) != count - 1:
        sys.exit(f"found {len(cuts)} pauses, need {count - 1}")
    starts = [0.15] + [round(g[2], 2) for g in cuts]
    return starts, dur


def svg_for(n, light):
    p = os.path.join(VIDEO, "figures", f"note-{n}.svg")
    if not os.path.exists(p):
        sys.exit(f"no drawing: export the Paper board 'Note {n} · 2/3 figure' to {p}")
    s = open(p).read()
    if light:
        s = re.sub(r'(<text[^>]*?)fill="#141416"', r'\1fill="#0B0B0D"', s)  # dark label on a filled shape stays dark
        for a, b in LIGHT.items():
            s = s.replace(a, b)
    s = re.sub(r"<(path|rect)\b", r'<\1 class="d" pathLength="1"', s) if light else s
    return s


def build(n):
    d = note(n)
    out = os.path.join(VIDEO, f"short-note-{n}")
    if out == SKELETON:
        sys.exit("note 11 is the hand-finished master; edit it directly")
    if os.path.exists(out):
        shutil.rmtree(out)
    shutil.copytree(SKELETON, out, ignore=shutil.ignore_patterns("renders", ".hyperframes", "node_modules", "compositions", "assets", "REFERENCES.md", "transcript.json"))
    os.makedirs(os.path.join(out, "assets")); os.makedirs(os.path.join(out, "compositions"))
    shutil.copy(os.path.join(SKELETON, "assets/wordmark-white.svg"), os.path.join(out, "assets"))
    raw = os.path.join(out, "assets/voice.mp3")
    count = voice(d, raw)
    starts, dur = segments(raw, count)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=7", "-ar", "48000",
                    os.path.join(out, "assets/voice-master.wav")], check=True)

    t_text, t_label = starts[1], starts[2]
    sent_t = starts[3:]
    sents = sentences(d["takeaway"])
    *body, last = sents
    lesson_start = round(t_label - 0.3, 2)
    end_local = round(sent_t[-1] - lesson_start - 0.1, 2)
    total = round(lesson_start + end_local + 0.5 + 1.4 + 0.6 + 2.8 + 0.4, 2)

    # quote scene
    words = d["text"].split()
    hook, rest = " ".join(words[:4]), " ".join(words[4:])
    is_quote = d["kind"] == "Quote"
    size = 58 if is_quote and len(d["text"]) < 110 else 44 if len(d["text"]) < 260 else 38
    q_html = escape(d["text"])
    attr = escape(f"{d['who']}, {d['year']}" if d["year"] else d["who"])
    merge = round(t_label - 1.4, 2)
    open(os.path.join(out, "compositions/quote.html"), "w").write(f"""<template>
  <style>
    #root {{ position:absolute; inset:0; background:#F3F3F1; font-family:"Outfit",sans-serif; overflow:hidden; }}
    #fig {{ position:absolute; left:320px; top:200px; width:440px; height:539px; }} #fig svg {{ width:440px; height:539px; }}
    #who {{ position:absolute; left:240px; width:600px; top:790px; text-align:center; font-size:30px; color:#5E5E62; }}
    #q {{ position:absolute; left:240px; width:600px; top:850px; text-align:center; font-size:{size}px; line-height:1.22; font-weight:600; color:#0B0B0C; letter-spacing:-0.015em; }}
    #hook {{ position:absolute; left:240px; width:600px; top:850px; text-align:center; font-size:{size}px; line-height:1.22; font-weight:600; color:#0B0B0C; letter-spacing:-0.015em; }}
    #frame {{ position:absolute; inset:0; background:#141416; opacity:0; }}
  </style>
  <div id="root" data-composition-id="quote" data-width="1080" data-height="1920">
    <div id="fig" class="clip" data-start="0" data-duration="{merge + 1.6}">{svg_for(n, True)}</div>
    <div id="who" class="clip" data-start="0" data-duration="{merge + 1.6}">{attr}</div>
    <div id="hook" class="clip" data-start="0" data-duration="{merge + 1.6}">{escape(hook)}{"…" if rest else ""}</div>
    <div id="q" class="clip" data-start="0" data-duration="{merge + 1.6}">{q_html}</div>
    <div id="frame" class="clip" data-start="0" data-duration="{merge + 1.6}"></div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    const d = [...document.querySelectorAll('#fig .d')];
    const keep = Math.ceil(d.length * 0.6);   // the frame-0 picture; the rest draws in under the name
    d.slice(keep).forEach((el, i, a) => tl.fromTo(el, {{ strokeDasharray: 1, strokeDashoffset: 1 }}, {{ strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }}, 0.2 + i * (1.4 / Math.max(a.length, 1))));
    tl.fromTo('#who', {{ opacity: 0 }}, {{ opacity: 1, duration: 0.6, ease: 'none' }}, 0.2);
    tl.fromTo('#hook', {{ opacity: 1 }}, {{ opacity: 0, duration: 0.3, ease: 'none' }}, {t_text - 0.05});
    tl.fromTo('#q', {{ opacity: 0 }}, {{ opacity: 1, duration: 0.6, ease: 'none' }}, {t_text - 0.05});
    tl.fromTo('#frame', {{ opacity: 0 }}, {{ opacity: 1, duration: 1.2, ease: 'power1.inOut' }}, {merge});
    window.__timelines["quote"] = tl;
  </script>
</template>
""")

    # lesson scene: one line at a time, then the end card
    shown = []
    for s, t in zip(body, sent_t[:-1]):
        parts = lines_for(s)
        span = (sent_t[sent_t.index(t) + 1] if t != sent_t[-1] else t + 2) - t
        for k, p in enumerate(parts):
            shown.append((p, round(t - lesson_start + k * span * len(" ".join(parts[:k])) / max(len(s), 1), 2)))
    divs, js = [], []
    for i, (p, t) in enumerate(shown):
        divs.append(f'    <div id="l{i}" class="l clip" data-start="0" data-duration="{total - lesson_start}">{escape(p)}</div>')
        js.append(f"    inn('#l{i}', {t});")
        if i + 1 < len(shown):
            js.append(f"    out('#l{i}', {round(shown[i + 1][1] - 0.37, 2)});")
    js.append(f"    out(['#l{len(shown) - 1}', '#label'], {round(end_local - 0.45, 2)});" if shown else f"    out('#label', {round(end_local - 0.45, 2)});")
    lw = last.rstrip(".").split()
    end_html = escape(" ".join(lw[:-1])) + f" <em>{escape(lw[-1])}.</em>"
    end_size = 64 if len(last) < 40 else 52
    per_line = 18 if end_size == 64 else 22
    mark_top = 800 + -(-len(last) // per_line) * round(end_size * 1.15) + 70
    open(os.path.join(out, "compositions/lesson.html"), "w").write(f"""<template>
  <style>
    #root {{ position:absolute; inset:0; background:#141416; font-family:"Outfit",sans-serif; color:#F3F3F1; overflow:hidden; }}
    #label {{ position:absolute; left:240px; width:600px; top:620px; text-align:center; font-size:30px; font-weight:600; color:#E8663A; letter-spacing:0.06em; }}
    .l {{ position:absolute; left:240px; width:600px; top:700px; text-align:center; font-size:56px; line-height:1.18; font-weight:600; letter-spacing:-0.02em; }}
    #house {{ position:absolute; left:360px; top:300px; width:360px; height:441px; }} #house svg {{ width:360px; height:441px; }}
    #end {{ position:absolute; left:240px; width:600px; top:800px; text-align:center; font-size:{end_size}px; line-height:1.15; font-weight:600; letter-spacing:-0.02em; }}
    #end em {{ font-family:"EB Garamond",serif; font-style:italic; font-weight:400; color:#E8663A; }}
    #mark {{ position:absolute; left:400px; top:{mark_top}px; width:280px; }}
    #black {{ position:absolute; inset:0; background:#000; opacity:0; }}
  </style>
  <div id="root" data-composition-id="lesson" data-width="1080" data-height="1920">
    <div id="label" class="clip" data-start="0" data-duration="{total - lesson_start}">WHAT WE LEARN FROM THIS</div>
{chr(10).join(divs)}
    <div id="house" class="clip" data-start="0" data-duration="{total - lesson_start}">{svg_for(n, False)}</div>
    <div id="end" class="clip" data-start="0" data-duration="{total - lesson_start}">{end_html}</div>
    <img id="mark" class="clip" src="assets/wordmark-white.svg" data-start="0" data-duration="{total - lesson_start}" alt="eazy/access" />
    <div id="black" class="clip" data-start="0" data-duration="{total - lesson_start}"></div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    const inn = (sel, t, d = 0.5) => tl.fromTo(sel, {{ opacity: 0 }}, {{ opacity: 1, duration: d, ease: 'none' }}, t);
    const out = (sel, t, d = 0.35) => tl.fromTo(sel, {{ opacity: 1 }}, {{ opacity: 0, duration: d, ease: 'none', immediateRender: false }}, t);
    inn('#label', 0.3);
{chr(10).join(js)}
    inn(['#house', '#end'], {end_local});
    inn('#mark', {round(end_local + 1.9, 2)}, 0.6);
    tl.fromTo('#black', {{ opacity: 0 }}, {{ opacity: 1, duration: 0.4, ease: 'none' }}, {round(total - lesson_start - 0.4, 2)});
    window.__timelines["lesson"] = tl;
  </script>
</template>
""")

    idx = open(os.path.join(SKELETON, "index.html")).read()
    idx = re.sub(r'(id="root"[^>]*data-duration=")[\d.]+', rf"\g<1>{total}", idx)
    idx = re.sub(r'(id="quote"[^>]*data-duration=")[\d.]+', rf"\g<1>{merge + 1.6}", idx)
    idx = re.sub(r'(id="lesson"[^>]*data-start=")[\d.]+(" data-duration=")[\d.]+', rf"\g<1>{lesson_start}\g<2>{round(total - lesson_start, 2)}", idx)
    open(os.path.join(out, "index.html"), "w").write(idx)
    json.dump(dict(note=n, starts=starts, voice_s=dur, total=total, lines=shown, end=last), open(os.path.join(out, "build.json"), "w"), indent=1)
    print(f"note {n}: {total}s, segments {starts}")
    return out


if __name__ == "__main__":
    n = sys.argv[1].zfill(2)
    out = build(n)
    if "--render" in sys.argv:
        subprocess.run(["npx", "hyperframes", "check", "--json"], cwd=out, capture_output=True)
        subprocess.run(["npm", "run", "render"], cwd=out, check=True)
