# Configuration for MIMIX EDU BOX Pi Client

# API Configuration
# Replace with your actual Laptop/Server IP
API_BASE_URL = "http://localhost:5000" 

# Audio Configuration
SAMPLE_RATE = 16000
CHANNELS = 1
RECORD_DURATION = 0.5  # Seconds (Faster chunks for real-time feel)

# Hardware Device Hints (Case-insensitive)
# Adjust these based on your actual hardware device names from list_input_devices()
EXTERNAL_DEVICE_INPUT_NAME_HINT = "USB"  # e.g., "USB Audio Device" or "Line"
EXTERNAL_MIC_INPUT_NAME_HINT = "Mic"     # e.g., "USB Microphone" or "ReSpeaker"

# UI Configuration
FULLSCREEN = True
