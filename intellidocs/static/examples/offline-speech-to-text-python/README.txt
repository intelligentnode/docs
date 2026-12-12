Offline speech to text in Python
From the guide: https://www.intellinode.ai/articles/offline-speech-to-text-python

What is here
  transcribe.py          turns one audio file into text
  transcribe_folder.py   turns every recording in a folder into a .txt file
  sample.wav             a short sentence read by a computer voice, for a first test

Setup (a recent version of Python)
  pip install "intelli[offline]"

Run
  python transcribe.py sample.wav
  python transcribe_folder.py my_recordings

The first run downloads the Whisper model once (about 150 MB for whisper_tiny_en).
After that, nothing is sent anywhere and no internet or API key is needed.
Audio files: WAV, FLAC or OGG. Convert MP3 or M4A first, for example:
  ffmpeg -i meeting.m4a -ar 16000 -ac 1 meeting.wav
