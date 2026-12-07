---
title: "Dictation Statistics: Speaking vs Typing Speed and Speech Recognition Accuracy"
description: "Sourced numbers on how fast people speak, type and dictate, and how accurate speech recognition is, including Apple's on-device engine. Every figure links to its original study, with the method and its limits."
published: "2026-12-07"
category: "how-speech-to-text-works"
primaryKeyword: "dictation statistics"
tldr: "In a peer-reviewed lab study, English dictation reached 153 words per minute against 52 on a phone keyboard (2.93× faster). A study of 168,000 typists found an average desktop speed of 52 wpm. On clean benchmark audio, Apple's on-device speech engine scored 2.12% word error rate in a 2026 vendor benchmark; the best open models average about 5.4% across harder English test sets."
faq: [{"q":"How much faster is speaking than typing?","a":"In a Stanford, University of Washington and Baidu lab study, English speech input ran at 153 words per minute versus 52 on a phone keyboard, 2.93 times faster. Mandarin was 2.87 times faster (123 vs 43 wpm)."},{"q":"What is the average typing speed?","a":"About 52 words per minute, from an online study of 168,000 volunteers and 136 million keystrokes (Aalto University and University of Cambridge, CHI 2018). Most people typed 30–60 wpm; the fastest reached 120."},{"q":"How fast do people talk in conversation?","a":"In 2,438 recorded English phone conversations, the average was 196 words per minute including pauses, and 236 wpm counting only the time spent speaking (University of Pennsylvania, 2006)."},{"q":"How accurate is Apple's on-device speech recognition?","a":"In a July 2026 benchmark on LibriSpeech, Apple's SpeechAnalyzer scored 2.12% word error rate on clean speech and 4.56% on harder speech, ahead of Whisper Small (3.74% and 7.95%). The benchmark was run by a transcription app maker, not an independent lab."}]
---

Writers often need a number for "how much faster is voice than typing?" or "how accurate is speech recognition now?". This page collects the figures we trust, each linked to the original source, with how it was measured and what it can't tell you.

**How this page was built.** We read each source ourselves and quote its own numbers; checked 7 December 2026. We make a dictation app ([MacVoice](/)), so we've flagged where a source also sells speech software. None of the numbers here are our own measurements.

## Speaking vs typing speed

| Measure | Figure | Source |
| --- | --- | --- |
| English dictation on a phone | **153 wpm** | [Ruan et al., IMWUT 2017](https://arxiv.org/abs/1608.07323) |
| English phone keyboard, same study | **52 wpm** | same |
| Speed-up, English | **2.93×** | same |
| Speed-up, Mandarin | **2.87×** (123 vs 43 wpm) | same |
| Average desktop typing speed | **52 wpm** | [Dhakal et al., CHI 2018](https://userinterfaces.aalto.fi/136Mkeystrokes/) |
| Typical desktop range | **30–60 wpm**; fastest **120 wpm** | [Aalto University](https://aalto.fi/en/news/the-traits-of-fast-typists-discovered-by-analysing-136-million-keystrokes) |
| Trained typists, 1970s–80s | **60–90 wpm** | same |
| Conversation, including pauses | **196 wpm** | [Yuan, Liberman & Cieri, Interspeech 2006](https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf) |
| Conversation, speaking time only | **236 wpm** | same |

**How they were measured**

- **Ruan et al.:** a lab study at Stanford, the University of Washington and Baidu. People copied short phrases on an iPhone 6 Plus using either the built-in keyboard or Baidu's Deep Speech 2 recogniser, in English and Mandarin. During entry speech made fewer errors (5.30% vs 11.22% corrected error rate), but it left slightly more in the final text (1.30% vs 0.79%).
- **Dhakal et al.:** an online typing test taken by 168,000 volunteers (136 million keystrokes), typing randomised sentences.
- **Yuan, Liberman & Cieri:** 2,438 telephone conversations from the English Switchboard corpus. Speed depends on what you count: 196 wpm across the whole call, 236 wpm with silences removed, 164 wpm when adding up each speaker's turns. Strangers averaged 193 wpm and friends and family 214 wpm, in two other corpora.

**What these numbers can't tell you**

- **Short phrases in a quiet lab are a best case.** Real writing includes thinking time, editing and background noise.
- **Phone vs desktop.** The 3× speed-up compares speech with a phone keyboard, and desktop typing is faster than phone typing. Both studies happen to land on 52 wpm, but they measured different things.
- **Volunteers.** People who choose to take an online typing test may type faster than average.
- **Conversation isn't dictation.** People talk faster than they dictate, because dictating means choosing words for the page.

We go through these caveats in [speaking vs typing speed](/blog/speaking-vs-typing-speed).

## Speech recognition accuracy

Accuracy is usually reported as **word error rate (WER)**: wrong, missing and extra words divided by the words spoken. Lower is better. ([How WER works](/blog/word-error-rate-explained).)

| Measure | Figure | Source |
| --- | --- | --- |
| Best open model, average English WER | **5.42%** (Cohere Labs Transcribe) | [Open ASR Leaderboard, results as of 27 March 2026](https://arxiv.org/abs/2510.06961) |
| OpenAI Whisper Large v3, same average | **7.44%** | same |
| Apple SpeechAnalyzer, LibriSpeech clean / harder | **2.12% / 4.56%** | [Lyonesse benchmark, July 2026](https://lyonesse.app/blog/apple-speech-api-benchmark.html) |
| Whisper Small, same test | **3.74% / 7.95%** | same |
| Apple's older SFSpeechRecognizer, same test | **9.02% / 16.25%** | same |
| Apple SpeechTranscriber vs whisper-small.en, earnings calls | **14.0 vs 12.8** error rate | [Argmax, June 2025](https://www.argmaxinc.com/blog/apple-and-argmax) |
| Same transcript, raw vs normalised | **57.1% vs 12.5%** WER | [AssemblyAI](https://www.assemblyai.com/blog/speech-to-text-accuracy) |
| Same transcript, raw vs normalised | **41% vs 8%** WER | [Speechmatics](https://docs.speechmatics.com/speech-to-text/accuracy-benchmarking) |

**How they were measured**

- **Open ASR Leaderboard:** a public benchmark run by Hugging Face and collaborators. It averages WER over several English test sets, with one shared rule for normalising text. The [live leaderboard](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard) changes as new models arrive.
- **Lyonesse** (formerly Inscribe) **sells a transcription app.** It ran 5,559 LibriSpeech utterances (2,620 clean, 2,939 harder) on an M2 Pro with macOS 26.5.1, and reported SpeechAnalyzer as about 3× faster than Whisper Small. Only the smaller Whisper models were tested.
- **Argmax sells on-device speech tools.** It used about 12 hours of earnings-call audio on an M4 Mac mini with an early macOS 26 beta. Apple's engine was slightly less accurate than whisper-small.en but about twice as fast (speed factor 70 vs 35).
- **AssemblyAI and Speechmatics** each scored one sentence pair twice: once as-is, once after normalisation ("Dr." = "doctor", no punctuation and so on). Both are speech API companies.

**What these numbers can't tell you**

- **Benchmarks aren't your voice.** LibriSpeech is people reading audiobooks aloud. Your accent, microphone, background noise and vocabulary will change the result.
- **WERs from different sources aren't comparable.** Each uses its own test audio and normalisation rules, and normalisation alone can move a score several-fold.
- **Vendor benchmarks.** Two of the comparisons come from companies that sell speech software. We found no independent replication of the SpeechAnalyzer figures.

## Worked example: a 1,000-word document

This is our arithmetic, using the figures above:

- At the average **52 wpm**, typing 1,000 words takes about **19 minutes**.
- At the **153 wpm** dictation rate measured in the lab, it takes about **6.5 minutes**.
- Real-world savings are smaller, because the lab figure leaves out thinking and editing time. Treat 3× as the ceiling, not the expected result.

## Using these numbers

Quote any figure here, but please cite the original study linked in its row; it's the source that matters. If a link breaks or a newer study replaces one of these, tell us and we'll update the page.

If you want to try dictation on a Mac, we make [a free, on-device dictation app for macOS](/download) built on Apple's SpeechAnalyzer engine.
