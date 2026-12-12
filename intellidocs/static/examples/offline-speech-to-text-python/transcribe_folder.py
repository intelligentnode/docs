"""Turn every recording in a folder into a text file, on this computer.

Usage:  python transcribe_folder.py recordings
Each recording gets a .txt file with the same name next to it.
"""
import sys
import time
from pathlib import Path

import soundfile as sf
from intelli.wrappers.keras_wrapper import KerasWrapper

MODEL = "whisper_tiny_en"
AUDIO_TYPES = {".wav", ".flac", ".ogg"}


def main(folder):
    files = sorted(p for p in Path(folder).iterdir() if p.suffix.lower() in AUDIO_TYPES)
    if not files:
        print(f"No audio files found in {folder}")
        return

    wrapper = KerasWrapper(model_name=MODEL)  # load the model once, use it for every file
    for path in files:
        audio, sample_rate = sf.read(path)
        if audio.ndim > 1:
            audio = audio.mean(axis=1)
        started = time.time()
        text = wrapper.transcript(audio_data=audio, sample_rate=sample_rate, language="<|en|>")
        path.with_suffix(".txt").write_text(text.strip() + "\n")
        print(f"{path.name}: {len(audio) / sample_rate:.0f}s of audio in {time.time() - started:.1f}s -> {path.stem}.txt")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "recordings")
