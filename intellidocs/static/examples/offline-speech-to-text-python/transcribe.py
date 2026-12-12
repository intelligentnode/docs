"""Turn one audio file into text on this computer, with no internet and no API key.

Usage:  python transcribe.py sample.wav
"""
import sys
import time

import soundfile as sf
from intelli.wrappers.keras_wrapper import KerasWrapper

MODEL = "whisper_tiny_en"  # small and fast; try whisper_base_en or whisper_small_en for harder audio


def main(path):
    audio, sample_rate = sf.read(path)
    if audio.ndim > 1:  # stereo: keep one channel
        audio = audio.mean(axis=1)

    wrapper = KerasWrapper(model_name=MODEL)
    started = time.time()
    text = wrapper.transcript(audio_data=audio, sample_rate=sample_rate, language="<|en|>")
    seconds = time.time() - started

    print(text)
    print(f"\n{len(audio) / sample_rate:.0f} seconds of audio, transcribed in {seconds:.1f} seconds with {MODEL}.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "sample.wav")
