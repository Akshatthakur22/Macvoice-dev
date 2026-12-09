---
title: "Apple SpeechAnalyzer Explained: How It Works, Swift Example and Lessons from Shipping It"
seoTitle: "Apple SpeechAnalyzer: How It Works + Swift Example (2026)"
description: "Apple SpeechAnalyzer is the on-device speech-to-text API in macOS 26 and iOS 26. What it is, a working Swift example, and pitfalls we hit shipping it."
published: "2026-11-18"
updated: "2026-12-09"
category: "how-speech-to-text-works"
primaryKeyword: "apple speechanalyzer"
tldr: "SpeechAnalyzer is Apple’s on-device speech-to-text framework, introduced at WWDC 2025 for macOS 26 and iOS 26. You add a module (SpeechTranscriber for general speech, DictationTranscriber for keyboard-style dictation), make sure macOS has the language model, feed it audio in the format it asks for, and read volatile then final results. Independent tests found it fast and competitive with Whisper Small on English."
faq: [{"q": "Does SpeechAnalyzer work offline?", "a": "Yes. Transcription runs on-device once the system has downloaded the model for your language. The model is managed by the OS and shared between apps; downloading it is the only network step."}, {"q": "What is the difference between SpeechTranscriber and DictationTranscriber?", "a": "SpeechTranscriber is the new general-purpose model for long-form speech like meetings, lectures and dictation. DictationTranscriber uses Apple’s keyboard-dictation model, adds punctuation, and also works where SpeechTranscriber isn’t available. Check SpeechTranscriber.isAvailable and fall back to DictationTranscriber."}, {"q": "Does SpeechAnalyzer support custom vocabulary?", "a": "You can pass contextual strings through AnalysisContext. In our testing, DictationTranscriber used them but SpeechTranscriber produced identical output with and without them, so for custom words with SpeechTranscriber you need your own correction step after recognition."}, {"q": "Which OS versions support SpeechAnalyzer?", "a": "macOS 26 (Tahoe), iOS 26, iPadOS 26 and visionOS 26. On older systems the older SFSpeechRecognizer API is still available."}, {"q": "Which apps use SpeechAnalyzer?", "a": "Apple uses it in its own apps, such as Notes and Voice Memos transcription, and third-party apps can adopt it on iOS 26 and macOS 26. MacVoice uses SpeechAnalyzer for all of its dictation."}]
callout: "apple-dictation"
---

At WWDC 2025 Apple introduced a new speech-to-text framework, **SpeechAnalyzer**, for iOS 26 and macOS 26 (Tahoe). It's the engine behind a new generation of on-device transcription and dictation, including [MacVoice](/), which we built on it. This page explains what it is and how it compares, then gives a working Swift example and the problems we actually ran into shipping a dictation app on it.

## What it is

SpeechAnalyzer is a framework that turns audio into text. You don't use it alone: you give it one or more **modules**, and each module does one job.

- **SpeechTranscriber**: the new general-purpose model for long-form speech such as dictation, meetings and lectures.
- **DictationTranscriber**: Apple's keyboard-dictation model, with punctuation. Use it where SpeechTranscriber isn't available.
- **SpeechDetector**: voice activity detection, used alongside a transcriber.

Key traits:

- **On-device.** Recognition runs on the Mac or iPhone, not Apple's servers.
- **Streaming.** It returns *volatile* (provisional) results almost immediately, then *final* results as it becomes confident. Apps can show text while you talk.
- **Long-form.** Designed for long, natural speech, not just short commands.
- **System-managed models.** The speech model isn't bundled inside every app. The OS downloads it once per language and shares it. That's why an app built on it can be under 1 MB.

## What changed from the old Speech framework

Apple's older `SFSpeechRecognizer` API was built for short utterances, some languages needed Apple's servers, and on-device quality varied. SpeechAnalyzer is a redesign aimed at long, natural speech with on-device processing and better streaming results.

| | SFSpeechRecognizer (older) | SpeechAnalyzer (macOS 26 / iOS 26) |
|---|---|---|
| Designed for | Short requests and commands | Long-form speech: dictation, meetings, lectures |
| Where it runs | Apple's servers or on-device, depending on language | On-device |
| Results while you talk | Partial results | Volatile results, then final text |
| Speech model | Varies | Managed by the system, downloaded once per language |
| API style | Delegates and callbacks | Swift concurrency: `async` calls and `AsyncSequence` results |
| Available from | iOS 10, macOS 10.15 | iOS 26, macOS 26 |

## How fast and accurate is it?

Early independent tests are encouraging:

- **MacStories** (June 2025) reported it transcribing faster than OpenAI's Whisper in a hands-on test.
- **Inscribe** (July 2026, 5,559 LibriSpeech clips on an M2 Pro) reported **2.12% WER** on clean speech and 4.56% on noisy speech, versus 3.74% and 7.95% for Whisper Small, and faster processing.
- **Argmax**, which builds Whisper tooling, found Apple's engine **about twice as fast** as WhisperKit's whisper-small.en in their setup but **slightly less accurate** (14.0 vs 12.8 error rate on their test set).

So it's fast, and competitive with mid-size Whisper models on English. Large cloud models can still be more accurate on hard audio. Details in [Whisper vs Apple speech recognition](/blog/whisper-vs-apple-speech-recognition), and what the error-rate numbers mean in [word error rate explained](/blog/word-error-rate-explained).

## A minimal Swift example

This is the shortest path from microphone audio to text, based on the code MacVoice ships. It needs macOS 26 or iOS 26 and microphone permission. Error handling is left out to keep it readable.

```swift
import Speech
import AVFAudio

// 1. Pick a module for a language this device supports.
guard SpeechTranscriber.isAvailable,
      let locale = await SpeechTranscriber.supportedLocale(equivalentTo: .current)
else { return } // fall back to DictationTranscriber here
let transcriber = SpeechTranscriber(locale: locale, preset: .progressiveTranscription)

// 2. Make sure the model for that language is installed (downloads once).
if let request = try await AssetInventory.assetInstallationRequest(supporting: [transcriber]) {
    try await request.downloadAndInstall()
}

// 3. Create the analyzer and ask which audio format it wants.
let analyzer = SpeechAnalyzer(modules: [transcriber])
let format = await SpeechAnalyzer.bestAvailableAudioFormat(compatibleWith: [transcriber])!
try await analyzer.prepareToAnalyze(in: format) // load the model before audio arrives

// 4. Read results: volatile first, then final, for each stretch of speech.
let reader = Task {
    for try await result in transcriber.results {
        let text = String(result.text.characters)
        print(result.isFinal ? "final: \(text)" : "volatile: \(text)")
    }
}

// 5. Start, then feed audio converted to `format`.
let (input, feed) = AsyncStream<AnalyzerInput>.makeStream()
try await analyzer.start(inputSequence: input)
// For each microphone buffer, convert it with AVAudioConverter, then:
// feed.yield(AnalyzerInput(buffer: convertedBuffer))

// 6. Stop: flush the last words before tearing down.
feed.finish()
try await analyzer.finalizeAndFinishThroughEndOfInput()
try await reader.value
```

For snappier live text, add `.fastResults` to the preset's reporting options (`preset.reportingOptions.insert(.fastResults)`). It trades a little accuracy for responsiveness.

## Lessons from shipping a dictation app on SpeechAnalyzer

Apple's sample code gets you transcribing quickly. These are the things that broke for us later, in real use on real Macs.

**1. The model download can stall in "downloading".** `AssetInventory.status(forModules:)` can still report `.downloading` after `downloadAndInstall()` returns, which can mean the system deferred the install rather than that it is still running. Polling for minutes doesn't help. Request the installation again a few times with a growing delay, and show the user a clear "connect to the internet and try again" message if it never lands.

**2. Check `installedLocales` before anything else.** Asking `AssetInventory` on every start is a cross-process call. When `SpeechTranscriber.installedLocales` already contains the locale, skip it and start straight away.

**3. Custom vocabulary didn't change SpeechTranscriber's output.** You can pass names and jargon via `AnalysisContext` (`contextualStrings`). DictationTranscriber used them, but in our tests SpeechTranscriber gave identical output with and without them. MacVoice corrects custom words in its own pass after recognition instead. See [why dictation gets names wrong](/blog/why-dictation-gets-names-wrong).

**4. Call `prepareToAnalyze(in:)` before audio arrives.** Without it, the model loads on the first buffer and the first words come back noticeably late.

**5. Mix the microphone down to mono yourself.** Mic arrays can report three or more channels (a MacBook does this while a call app has voice processing on), and `AVAudioFormat(commonFormat:sampleRate:channels:interleaved:)` returns `nil` for more than two channels without an explicit layout. Average all channels into one, then convert to the analyzer's format.

**6. Use a new buffer for every chunk you send.** The analyzer reads queued buffers later on its own thread. Reusing one output buffer means it gets overwritten before it's read, and you hear about it as garbled or repeated text, not as an error.

**7. Retry once when the speech service is asleep.** After sleep, the system speech process can be suspended and the first start fails with `NSCocoaErrorDomain` 4097 or 4099. Waiting about 300 ms and starting again fixes it.

**8. Volatile text rewrites itself.** A volatile result describes the *current* stretch of speech and can change completely before it's final ("pearl" becomes "peer"). If you type text into other apps, you can't take it back. In live (Verbatim) mode, MacVoice types a word only once it's complete, meaning the recognizer has moved on to the next word, and it never rewrites what it has already typed. Polished mode waits for final results, so punctuation stays exact.

**9. Always finish with `finalizeAndFinishThroughEndOfInput()`.** Cancelling the task instead drops the last words the user said.

## Languages

SpeechTranscriber launched with around ten languages (including English, Spanish, French, German, Italian, Japanese, Korean, Portuguese, Chinese and Cantonese), and Apple has said more will follow. Support varies by device, so check at runtime: `SpeechTranscriber.supportedLocales` lists what the device can do, and `installedLocales` lists what's already downloaded. DictationTranscriber covers the same languages as Apple's keyboard dictation.

## What it means for dictation apps

Before SpeechAnalyzer, Mac dictation apps had two choices: use Apple's built-in Dictation (no control over cleanup or behaviour) or bundle their own model, often hundreds of megabytes to gigabytes. Now an app can use Apple's on-device engine directly and focus on the experience. MacVoice does exactly that:

- It uses SpeechTranscriber for recognition, so the app itself is under 1 MB.
- It fixes your **custom words** in its own pass, because SpeechTranscriber ignored them in our tests (lesson 3).
- It adds instant cleanup, voice commands and chat- and terminal-aware typing on top, and never touches the clipboard.

<!-- macvoice -->

## Privacy

Because SpeechAnalyzer runs on-device, apps built on it can do speech-to-text without uploading audio. The one network step is the OS downloading the language model the first time. See [on-device vs cloud speech recognition](/blog/on-device-vs-cloud-speech-recognition).

## Official resources

- [SpeechAnalyzer documentation](https://developer.apple.com/documentation/speech/speechanalyzer) (Apple Developer)
- [Bring advanced speech-to-text to your app with SpeechAnalyzer](https://developer.apple.com/videos/play/wwdc2025/277/) (WWDC25 session 277)
