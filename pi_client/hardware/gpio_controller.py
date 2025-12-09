# Mock implementation for GPIO Controller
import logging

logger = logging.getLogger(__name__)

try:
    from gpiozero import LED
    # Define pins (Adjust as needed)
    RECORDING_LED_PIN = 17
    PROCESSING_LED_PIN = 27
    
    _rec_led = LED(RECORDING_LED_PIN)
    _proc_led = LED(PROCESSING_LED_PIN)
    HAS_GPIO = True
except ImportError:
    logger.warning("gpiozero not found. Running in mock GPIO mode.")
    HAS_GPIO = False
except Exception as e:
    logger.warning(f"GPIO initialization failed: {e}. Running in mock GPIO mode.")
    HAS_GPIO = False

def set_recording(state: bool):
    if HAS_GPIO:
        try:
            if state:
                _rec_led.on()
            else:
                _rec_led.off()
        except Exception:
            pass
    logger.info(f"GPIO: Recording LED {'ON' if state else 'OFF'}")

def set_processing(state: bool):
    if HAS_GPIO:
        try:
            if state:
                _proc_led.on()
            else:
                _proc_led.off()
        except Exception:
            pass
    logger.info(f"GPIO: Processing LED {'ON' if state else 'OFF'}")
