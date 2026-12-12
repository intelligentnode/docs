---
slug: offline-speech-to-text-python
title: "Offline Speech to Text in Python: Transcribe Audio on Your Own Computer"
description: "Offline speech to text in Python with Whisper: transcribe meeting recordings, client calls and dictated notes on your own computer, with no internet, no API key and no fee per minute."
keywords: ["offline speech to text python", "python speech to text offline", "speech to text offline python", "offline speech recognition python", "offline voice recognition python", "whisper offline", "python whisper offline", "transcribe audio python", "local audio transcription", "speech to text without internet", "intelli whisper"]
tags: [{label: "Python", permalink: "/python"}, "Voice", "Local Models", "Tutorial"]
authors: [intellinode]
image: /img/articles/offline-speech-to-text-python.jpg
image_alt: "Vertical sound bars on the left turn into short lines of text on the right, inside one rounded frame, like speech becoming text on a single device"
date: 2026-12-12T00:00:00Z
---

import OpenInAI from '@site/src/components/OpenInAI';

A small law office records its client meetings so that nobody has to take notes during the conversation. After a few months there are several hundred recordings in a shared folder, and nobody has the time to listen to them again. The partners would like every meeting as text, so they can search for a name or a date, but they cannot upload the recordings to an online transcription service, because each file contains private details about a client.

Many teams are in the same position. A clinic has dictated patient notes, a factory has voice reports from a floor with no reliable connection, and a research group has interviews that it promised to keep private. In all of these cases the audio is useful only after it becomes text, and it is not allowed to leave the building.

Offline speech to text solves this. The model that turns speech into text runs on your own computer, so the recording is never sent anywhere, and there is no fee per minute of audio. In this guide we set it up in Python with Intelli, the Python library in IntelliNode, and the open Whisper models. You will transcribe one file first, and then a whole folder of recordings.

![Vertical sound bars on the left turn into short lines of text on the right, inside one rounded frame, like speech becoming text on a single device](/img/articles/offline-speech-to-text-python.jpg)

<!-- truncate -->

## What offline speech to text means

Speech to text, also called speech recognition or transcription, takes an audio recording and returns the words that were said. Most services do this in the cloud: your program uploads the audio, a model in a data center transcribes it, and the text comes back.

With the offline approach, the model is a file on your own machine. Your program loads it and transcribes the audio locally. The only time you need a connection is the first time, when the model is downloaded.

![Diagram: a recording goes into a Whisper model that runs on your own computer, and a text file comes out. Nothing is sent to a cloud service.](pathname:///img/articles/diagrams/offline-speech-to-text-python-flow.svg)

*The recording, the model and the text all stay on the same computer.*

<OpenInAI prompt={"Read this guide: https://www.intellinode.ai/articles/offline-speech-to-text-python\n\nHelp me set up offline speech to text in Python with Intelli (pip install \"intelli[offline]\", version 2.1.0 or above) and the Whisper models. Before writing code, ask me what kind of recordings I have, which language they are in, and whether the computer has a graphics card. Then follow the guide step by step and test it on one of my files."} />

## When offline transcription is the right choice

Offline transcription is not always the better option, so it helps to be clear about when it is.

**Your recordings are private.** Client meetings, patient notes, legal interviews and internal calls often may not be sent to a third party. When the model runs locally, there is no third party.

**You have a lot of audio.** Cloud services charge per minute. A local model costs nothing per minute, so a large archive of recordings does not become a large bill.

**The connection is poor or missing.** A local model works on a ship, in a factory or on a server with no internet access.

A cloud service is still the easier choice when the audio is not sensitive and you need the text quickly, or when you need live transcription during a phone call. Our guide to an [AI receptionist in Python](/articles/build-ai-voice-agent-python) uses a cloud model for that reason.

## What you need

- A computer with a recent version of Python. A graphics card makes transcription faster, but it is not required.
- Intelli 2.1.0 or above, installed with its offline extra.
- Your recordings as WAV, FLAC or OGG files.

### Get the example

You can download the complete example and run it without writing any code.

<a className="button button--primary button--sm" href="https://www.intellinode.ai/examples/offline-speech-to-text-python/offline-speech-to-text-python.zip" download="offline-speech-to-text-python.zip">Download the example (.zip)</a>

The folder contains two short scripts and a sample recording. Developers can install the library from the terminal:

<div className="terminal">

```bash
pip install "intelli[offline]"
```

</div>

The first time you load a model, its weights are downloaded and saved on your machine. For the smallest model that is about 150 MB. Some of the larger models ask you to accept a license with a free Kaggle account first, and the [Whisper page in the docs](/docs/python/offline-chatbot/whisper) lists those steps.

## Transcribe your first file

The whole job takes three steps: read the audio, load the model, and ask for the text. This is the main part of [`transcribe.py`](https://www.intellinode.ai/examples/offline-speech-to-text-python/transcribe.py):

```python
import soundfile as sf
from intelli.wrappers.keras_wrapper import KerasWrapper

audio, sample_rate = sf.read("sample.wav")

wrapper = KerasWrapper(model_name="whisper_tiny_en")
text = wrapper.transcript(audio_data=audio, sample_rate=sample_rate, language="<|en|>")
print(text)
```

There is no API key in this code, and it makes no request to a model provider. When we ran it on the sample recording in the example folder, it printed the following:

```text
Good morning, this is a note for the Friday meeting. We agreed to ship the new
invoice screen on 10 March, and Sarah will send the test results to the client
by Wednesday.
```

The speaker said "the tenth of March" and the model wrote "10 March", which is how Whisper usually handles dates and numbers. It also wrote the name as "Sarah", although the speaker meant "Sara". Names are the most common mistake in any transcription, so they are worth checking in the result.

## Transcribe a folder of recordings

One file is a test. The law office in our example has hundreds, and it wants a text file next to each recording. The second script, [`transcribe_folder.py`](https://www.intellinode.ai/examples/offline-speech-to-text-python/transcribe_folder.py), does that. It loads the model once and then uses it for every file:

```python
wrapper = KerasWrapper(model_name="whisper_tiny_en")  # load once

for path in files:
    audio, sample_rate = sf.read(path)
    text = wrapper.transcript(audio_data=audio, sample_rate=sample_rate, language="<|en|>")
    path.with_suffix(".txt").write_text(text.strip() + "\n")
```

You run it with the name of the folder:

<div className="terminal">

```bash
python transcribe_folder.py recordings
```

</div>

Each recording gets a text file with the same name. To confirm that nothing leaves the computer, we ran this script with the network blocked, and it produced the same text files.

Long recordings are not a problem. The library cuts the audio into pieces of up to 30 seconds, transcribes each piece, and joins the text.

## Choose a model size

Whisper comes in several sizes. A larger model makes fewer mistakes, especially with background noise, accents and unusual names, but it needs more memory and more time.

| Model | Size | A good fit for |
|---|---|---|
| `whisper_tiny_en` | 37 million parameters | Clear speech from one person, a first test |
| `whisper_base_en` | 124 million | Clear meetings, dictated notes |
| `whisper_small_en` | 242 million | Calls and meetings with some noise |
| `whisper_medium_en` | 764 million | Difficult audio, many speakers |
| `whisper_large_multi_v2` | 1.5 billion | The best accuracy, and other languages |

To change the model, you change one name in the script. We suggest starting with the tiny model to confirm that everything works, and then moving up one size at a time on a few of your real recordings until the mistakes are rare enough for your use.

The models that end in `_en` understand English only. For other languages, use a model that ends in `_multi` and pass the language, for example `language="<|ar|>"` for Arabic or `language="<|es|>"` for Spanish.

## How fast it is

We prefer to give the real numbers here. On our test laptop, which has no graphics card, the tiny model needed between two and five seconds of work for each second of audio. A 22 second note took more than a minute and a half.

This means that offline transcription on an ordinary laptop is a job to run in the background or overnight, and it is not suitable for live captions. A computer with a graphics card is usually much faster. If the folder is large, start the script in the evening and read the text files in the morning.

## Run it with no internet at all

After the first download, the scripts work without a connection. Some computers never have a connection, such as a server in a closed network. For those, you can download the model once on another machine, copy the folder of weights next to your code, and point the library at it with one setting. The docs explain the steps under [bundle the weights with your app](/docs/python/offline-chatbot/whisper#bundle-the-weights-with-your-app), including a Docker example.

## What to check before you rely on it

- **Names and numbers.** Read a few transcripts next to the audio. If names are often wrong, move to a larger model.
- **Audio format.** The scripts read WAV, FLAC and OGG. Convert MP3 or M4A files first, for example with the free tool ffmpeg. The README in the example has the command.
- **Who said what.** Whisper writes the words, but it does not label the speakers. A meeting comes out as one block of text.
- **Storage.** The text files contain the same private details as the recordings, so keep them in the same protected place.

## Where this fits with the rest of your tools

Once the recordings are text, they become useful to other tools. You can search them, or give them to a model that summarizes each meeting and lists the actions. If the summaries must stay private as well, that model can also run on your own machine. Our article on [local AI models](/articles/local-ai-models-on-device-ai) explains that side, and the [llama.cpp page](/docs/python/offline-chatbot/llamacpp) shows how to run one with the same library.

## Questions

### Can Python do speech to text without internet?

Yes. With a Whisper model saved on your computer, Python can transcribe audio with no connection. You need the internet only once, to download the model.

### Is offline Whisper free?

The Whisper models are open and free to use, and there is no fee per minute. Your only cost is the computer that runs them.

### How accurate is offline speech recognition?

It depends on the model size and the audio. With clear speech, even the smallest model gets most words right. With noise, accents or several speakers, the medium and large models are noticeably better.

### Do I need a graphics card?

No. The models run on a normal processor, but slowly. A graphics card usually makes transcription much faster, and it is worth having when you need to transcribe many hours of audio.

### Which audio formats work?

The example reads WAV, FLAC and OGG files. Other formats, such as MP3 and M4A, need to be converted first.

## The short version

If your recordings are private, or you have too many of them to pay per minute, you can turn them into text on your own computer. Install Intelli with its offline extra, start with the smallest Whisper model on one file, and then run the folder script on the rest. Check a few transcripts by ear, choose a larger model if the names are often wrong, and plan the work as a background job unless the machine has a graphics card.
