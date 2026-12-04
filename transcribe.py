#!/usr/bin/env python
"""transcribe.py -- speech-to-text for the video editor agent.

Usage:
  python transcribe.py <media> [out_srt] [out_txt] [--fast]
                        [--start SECONDS] [--duration SECONDS]

Reads audio directly from any file ffmpeg can open (mp4/webm/mov/mp3/wav...),
transcribes it with faster-whisper (local, free, no API key), and writes:

  <out_srt>  segment-timed SRT subtitles (the auto-caption track)
  <out_txt>  plain text with [MM:SS] timestamps per paragraph -- the agent
             reads THIS to pick highlight moments for reels.

The default model is "small". "base" misses names ("Beyoncé" comes back as
"beyond us"). --fast keeps "small" too. --hint-file is a utf-8 list of names
and the video title; those spellings are biased in, not written into the captions.
--start/--duration transcribe ONLY that window of the source (faster-whisper
itself is slow to seek far into a long file; a 2-hour podcast takes an hour,
a 40-second window takes seconds). Word times are absolute (window start
offset by --start) so the output drops into whole-video tooling unchanged.
Model files download once to the HF cache and are reused forever after.
"""
import sys
import os
import re

# Whole words only. The caption shows ****. The audio is left alone.
BAD_WORDS = {
    "ass", "asshole", "bastard", "bitch", "bitches", "bullshit",
    "cock", "cocks", "cunt", "cunts", "dick", "dicks",
    "fag", "faggot", "fags", "fuck", "fucked", "fucker", "fuckers", "fucking", "fucks",
    "motherfucker", "motherfuckers", "nigga", "nigger", "pussy", "shit", "shitty",
    "slut", "sluts", "whore", "whores",
}


def censor_word(word):
    m = re.match(r"^([^A-Za-z]*)([A-Za-z']+)(.*)$", word or "")
    if not m:
        return word
    core = m.group(2).lower().replace("'", "")
    if core not in BAD_WORDS:
        return word
    return m.group(1) + "****" + m.group(3)


def censor_text(text):
    return " ".join(censor_word(part) for part in (text or "").split(" "))


def spread_collapsed(words):
    """A stuck whisper timestamp puts a whole sentence on one instant, and the
    caption group then appears and vanishes. Give that run a slice of time."""
    out = []
    i = 0
    while i < len(words):
        j = i + 1
        while j < len(words) and abs(words[j]["s"] - words[i]["s"]) < 0.05 and (words[j]["e"] - words[j]["s"]) < 0.08:
            j += 1
        run = words[i:j]
        collapsed = len(run) >= 3 and (run[0]["e"] - run[0]["s"]) < 0.08
        if not collapsed:
            out.extend(run)
            i = j
            continue
        nxt = words[j]["s"] if j < len(words) else run[0]["s"] + 0.28 * len(run)
        span = max(0.16 * len(run), min(max(0.0, nxt - run[0]["s"]), 0.34 * len(run)))
        step = span / float(len(run))
        t = run[0]["s"]
        for w in run:
            out.append({"w": w["w"], "s": round(t, 3), "e": round(t + step, 3)})
            t += step
        i = j
    return out


def ts(t):
    """seconds -> SRT timestamp 00:00:00,000"""
    h = int(t // 3600)
    m = int(t % 3600 // 60)
    s = t % 60
    return "%02d:%02d:%06.3f" % (h, m, s)


def _flag(name, default=None):
    """read --name VALUE from argv"""
    argv = sys.argv[1:]
    for i, a in enumerate(argv):
        if a == name and i + 1 < len(argv):
            try:
                return float(argv[i + 1])
            except ValueError:
                return default
    return default


def _opt(name):
    argv = sys.argv[1:]
    for i, a in enumerate(argv):
        if a == name and i + 1 < len(argv):
            return argv[i + 1]
    return ""


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        print("usage: transcribe.py <media> [out_srt] [out_txt] [--fast] [--start S] [--duration S]")
        return 2
    src = args[0]
    if not os.path.exists(src):
        print("ERROR: no such file: " + src)
        return 2
    stem = os.path.splitext(src)[0]
    out_srt = args[1] if len(args) > 1 else stem + ".srt"
    out_txt = args[2] if len(args) > 2 else stem + ".txt"
    model_name = "small"
    clip_start = _flag("--start")
    clip_dur = _flag("--duration")
    hint = ""
    hint_file = _opt("--hint-file")
    if hint_file and os.path.exists(hint_file):
        with open(hint_file, encoding="utf-8") as f:
            hint = " ".join(f.read().split())[:400]

    from faster_whisper import WhisperModel
    import inspect
    # int8 on CPU: lower memory, negligible accuracy change
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    # A clip window is already short. The silence filter was dropping a spoken
    # stretch (reel 6 lost about 13s after "no."), so the captions just stopped.
    kwargs = {"vad_filter": clip_start is None, "word_timestamps": True}
    if hint:
        params = inspect.signature(model.transcribe).parameters
        # hotwords biases the spelling. initial_prompt can leak into the
        # first caption, so it is only the fallback.
        # initial_prompt gets spoken back as the captions. Reel 10's words
        # were the YouTube title. hotwords only biases spelling.
        if "hotwords" in params:
            kwargs["hotwords"] = hint
    if clip_start is not None:
        # clip_timestamps transcribes only the window — a 40s slice of a
        # 2-hour podcast takes seconds instead of the hour the whole file
        # costs. Word times stay ABSOLUTE (window included), so the output
        # drops into whole-video tooling unchanged.
        end = clip_start + (clip_dur if clip_dur is not None and clip_dur > 0 else 1e9)
        kwargs["clip_timestamps"] = [clip_start, end]
    def harvest(segments, info):
        srt_lines = []
        txt_lines = []
        words_json = []
        para_open = False
        last_end = 0.0
        n = 0
        last_pct = -1
        total = max(info.duration or 0, 1)
        for seg in segments:
            # live progress lines ("transcribing 42%") -- the MCP bridge parses
            # any NN% from a tracked process and feeds the chat's progress bar
            pct = min(99, int(seg.start / total * 100))
            if pct != last_pct:
                last_pct = pct
                print("transcribing %d%%" % pct, flush=True)
            text = censor_text((seg.text or "").strip())
            if not text:
                continue
            n += 1
            srt_lines.append("%d\n%s --> %s\n%s\n" % (n, ts(seg.start), ts(seg.end), text))
            for w in (seg.words or []):
                word = (w.word or "").strip()
                if word:
                    words_json.append({"w": censor_word(word), "s": round(w.start, 3), "e": round(w.end, 3)})
            if not para_open or seg.start - last_end > 2.5:
                txt_lines.append("[%02d:%02d] %s" % (int(seg.start) // 60, int(seg.start) % 60, text))
                para_open = True
            else:
                txt_lines.append(text)
            last_end = seg.end
        return srt_lines, txt_lines, spread_collapsed(words_json), n, info

    def echo_ratio(words, hint_text):
        bag = set(re.findall(r"[a-z0-9']+", (hint_text or "").lower()))
        bag -= {"the", "and", "on", "a", "of", "to", "in", "his", "her"}
        if len(bag) < 2 or len(words) < 4:
            return 0
        hit = 0
        for w in words:
            core = re.sub(r"[^a-z0-9']", "", w["w"].lower())
            if core and core in bag:
                hit += 1
        return hit / float(len(words))

    srt_lines, txt_lines, words_json, n, info = harvest(*model.transcribe(src, **kwargs))
    # The name list came back as the captions (reel 10 was the video title).
    # Read the window again with no list.
    if hint and echo_ratio(words_json, hint) >= 0.55:
        print("name list echoed as captions, transcribing the window again", flush=True)
        kwargs.pop("hotwords", None)
        srt_lines, txt_lines, words_json, n, info = harvest(*model.transcribe(src, **kwargs))
    with open(out_srt, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(srt_lines) + "\n")
    with open(out_txt, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(txt_lines) + "\n")
    # word-level timing next to the SRT — captions_ass.py builds the animated
    # karaoke captions from this (seg-level SRT is too coarse for pop captions)
    out_words = os.path.splitext(out_srt)[0] + ".words.json"
    with open(out_words, "w", encoding="utf-8", newline="\n") as f:
        import json
        json.dump(words_json, f, ensure_ascii=False)
    print("OK srt=%s txt=%s words=%s duration=%.1fs segments=%d" %
          (out_srt, out_txt, out_words, info.duration or 0, n))
    print("transcribing 100%", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
