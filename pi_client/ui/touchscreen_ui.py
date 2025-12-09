import tkinter as tk
from tkinter import messagebox
import threading
import logging
import base64
from pi_client import config
from pi_client.hardware import audio_io, gpio_controller
from pi_client import api_client

logger = logging.getLogger(__name__)

class MimixApp:
    def __init__(self, root):
        self.root = root
        self.root.title("MIMIX EDU BOX")
        self.root.geometry("800x480")
        if config.FULLSCREEN:
            self.root.attributes('-fullscreen', True)
            self.root.bind("<Escape>", lambda e: self.root.attributes("-fullscreen", False))

        # Style
        self.bg_color = "#1e1e2e"
        self.text_color = "#cdd6f4"
        self.accent_color = "#89b4fa"
        self.root.configure(bg=self.bg_color)

        # State
        self.selected_mode = tk.StringVar(value="external_device") # 'external_device' or 'external_mic'
        self.is_processing = False

        self._setup_ui()
        self._detect_devices_on_startup()

    def _setup_ui(self):
        # Header
        header = tk.Frame(self.root, bg=self.bg_color)
        header.pack(pady=20)
        tk.Label(header, text="MIMIX EDU BOX - LIVE TRANSLATION", font=("Helvetica", 24, "bold"), bg=self.bg_color, fg=self.accent_color).pack()

        # Device Selection
        selection_frame = tk.Frame(self.root, bg=self.bg_color)
        selection_frame.pack(pady=20)
        
        tk.Label(selection_frame, text="Select Audio Source:", font=("Helvetica", 14), bg=self.bg_color, fg=self.text_color).pack(anchor="w")
        
        # Radio Buttons
        rb_style = {"bg": self.bg_color, "fg": self.text_color, "font": ("Helvetica", 12), "selectcolor": "#313244", "activebackground": self.bg_color, "activeforeground": self.text_color}
        
        tk.Radiobutton(selection_frame, text="External Device Audio (HDMI/Aux)", variable=self.selected_mode, value="external_device", **rb_style).pack(anchor="w", pady=5)
        tk.Radiobutton(selection_frame, text="External Microphone (USB Mic)", variable=self.selected_mode, value="external_mic", **rb_style).pack(anchor="w", pady=5)

        # Action Button
        self.btn_translate = tk.Button(self.root, text="Start Live Translation (3s)", command=self.start_translation_thread, 
                                       font=("Helvetica", 16, "bold"), bg=self.accent_color, fg="#11111b", height=2, width=30)
        self.btn_translate.pack(pady=20)

        # Output Area
        output_frame = tk.Frame(self.root, bg=self.bg_color)
        output_frame.pack(fill="both", expand=True, padx=40)

        # Transcript
        tk.Label(output_frame, text="Original Transcript:", font=("Helvetica", 12, "bold"), bg=self.bg_color, fg="#fab387").pack(anchor="w")
        self.lbl_transcript = tk.Label(output_frame, text="...", font=("Helvetica", 14), bg=self.bg_color, fg=self.text_color, wraplength=700, justify="left")
        self.lbl_transcript.pack(anchor="w", pady=(0, 20))

        # Translation
        tk.Label(output_frame, text="Translated Output:", font=("Helvetica", 12, "bold"), bg=self.bg_color, fg="#a6e3a1").pack(anchor="w")
        self.lbl_translation = tk.Label(output_frame, text="...", font=("Helvetica", 16, "bold"), bg=self.bg_color, fg=self.text_color, wraplength=700, justify="left")
        self.lbl_translation.pack(anchor="w")
        
        # Exit Button (for testing/easy exit)
        tk.Button(self.root, text="X", command=self.root.destroy, bg="#f38ba8", fg="black", width=3).place(x=760, y=10)

    def _detect_devices_on_startup(self):
        devices = audio_io.list_input_devices()
        dev_names = [d['name'] for d in devices]
        logger.info(f"Startup: Detected devices: {dev_names}")
        # In a real app, might want to show this in a status bar
        
    def start_translation_thread(self):
        if self.is_processing:
            return
        threading.Thread(target=self.run_translation_flow, daemon=True).start()

    def run_translation_flow(self):
        self.is_processing = True
        self.btn_translate.config(state="disabled", text="Recording...")
        self.lbl_transcript.config(text="Recording...")
        self.lbl_translation.config(text="...")
        
        gpio_controller.set_recording(True)
        
        try:
            mode = self.selected_mode.get()
            audio_bytes = None
            
            # 1. Record
            logger.info(f"Starting recording in mode: {mode}")
            if mode == "external_device":
                audio_bytes = audio_io.record_chunk_from_external_device(config.RECORD_DURATION)
            elif mode == "external_mic":
                audio_bytes = audio_io.record_chunk_from_external_mic(config.RECORD_DURATION)
            
            logger.info(f"Recording finished. Bytes captured: {len(audio_bytes) if audio_bytes else 0}")
            gpio_controller.set_recording(False)
            gpio_controller.set_processing(True)
            
            self.update_ui_text(self.btn_translate, text="Translating...")
            
            # 2. Call API
            # For now hardcoding langs, could be added to UI
            logger.info("Calling Translation API...")
            # Note: Assuming source is english and target is tamil as per context, but making it flexible in code if config extended
            result = api_client.send_live_translation_request(audio_bytes, source_lang="en", target_lang="ta")
            
            transcript = result.get("transcript", "")
            translated_text = result.get("translated_text", "")
            audio_b64 = result.get("audio_base64", "")
            
            logger.info(f"Translation received: {transcript} -> {translated_text}")
            
            # 3. Update UI
            self.update_ui_labels(transcript, translated_text)
            
            # 4. Play Audio
            if audio_b64:
                logger.info("Decoding and playing audio response...")
                wav_bytes = base64.b64decode(audio_b64)
                audio_io.play_wav_bytes(wav_bytes)
            else:
                logger.warning("No audio_base64 in response.")
                
        except Exception as e:
            logger.error(f"Translation flow error: {e}")
            self.show_error(str(e))
            
        finally:
            self.is_processing = False
            gpio_controller.set_recording(False)
            gpio_controller.set_processing(False)
            self.update_ui_text(self.btn_translate, state="normal", text="Start Live Translation (3s)")

    # Thread-safe UI updates helpers
    def update_ui_text(self, widget, **kwargs):
        self.root.after(0, lambda: widget.config(**kwargs))

    def update_ui_labels(self, transcript, translation):
        self.root.after(0, lambda: self._update_labels_impl(transcript, translation))
        
    def _update_labels_impl(self, transcript, translation):
        self.lbl_transcript.config(text=transcript)
        self.lbl_translation.config(text=translation)

    def show_error(self, message):
        self.root.after(0, lambda: messagebox.showerror("Error", message))
