import requests
import base64
import logging
from pi_client import config

logger = logging.getLogger(__name__)

def send_live_translation_request(audio_wav_bytes: bytes, source_lang: str, target_lang: str) -> dict:
    """Sends audio to the AI server for translation."""
    url = f"{config.API_BASE_URL}/api/live/translate-speech"
    
    files = {
        'audio_file': ('chunk.wav', audio_wav_bytes, 'audio/wav')
    }
    data = {
        'source_lang': source_lang,
        'target_lang': target_lang
    }
    
    logger.info(f"Sending request to {url}...")
    try:
        response = requests.post(url, files=files, data=data, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        logger.error(f"API Request failed: {e}")
        raise e
