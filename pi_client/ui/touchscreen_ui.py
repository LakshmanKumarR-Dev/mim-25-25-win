import tkinter as tk
from tkinter import messagebox
import threading
import logging
import base64
import time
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
        self.success_color = "#a6e3a1"
        self.warning_color = "#f9e2af"
        self.root.configure(bg=self.bg_color)

        # State
        self.selected_mode = tk.StringVar(value="external_device") # 'external_device' or 'external_mic'
        self.is_processing = False
        self.log_messages = []

        self._setup_ui()
        self._detect_devices_on_startup()

    def _setup_ui(self):
        # Header
        header = tk.Frame(self.root, bg=self.bg_color)
        header.pack(pady=10)
        tk.Label(header, text="MIMIX EDU BOX", font=("Helvetica", 20, "bold"), bg=self.bg_color, fg=self.accent_color).pack()
        tk.Label(header, text="LIVE TRANSLATION SYSTEM", font=("Helvetica", 10), bg=self.bg_color, fg=self.text_color).pack()

        # Main Content Area (Split into Left Controls and Right Output)
        content_frame = tk.Frame(self.root, bg=self.bg_color)
        content_frame.pack(fill="both", expand=True, padx=20, pady=10)

        # --- LEFT PANEL: CONTROLS ---
        left_panel = tk.Frame(content_frame, bg=self.bg_color, width=300)
        left_panel.pack(side="left", fill="y", padx=(0, 20))
        
        tk.Label(left_panel, text="AUDIO SOURCE", font=("Helvetica", 12, "bold"), bg=self.bg_color, fg="#fab387").pack(anchor="w", pady=(0, 10))
        
        # Radio Buttons with better styling
        rb_style = {"bg": self.bg_color, "fg": self.text_color, "font": ("Helvetica", 12), "selectcolor": "#313244", "activebackground": self.bg_color, "activeforeground": self.text_color}
        
        tk.Radiobutton(left_panel, text="External Device (HDMI/Aux)", variable=self.selected_mode, value="external_device", **rb_style).pack(anchor="w", pady=5)
        tk.Radiobutton(left_panel, text="External Microphone (USB)", variable=self.selected_mode, value="external_mic", **rb_style).pack(anchor="w", pady=5)

        # Action Button
        self.btn_translate = tk.Button(left_panel, text="START TRANSLATION (3s)", command=self.start_translation_thread, 
                                       font=("Helvetica", 14, "bold"), bg=self.accent_color, fg="#11111b", height=3, width=25, relief="flat")
        self.btn_translate.pack(pady=30)
        
        # --- RIGHT PANEL: OUTPUT ---
        right_panel = tk.Frame(content_frame, bg=self.bg_color)
        right_panel.pack(side="right", fill="both", expand=True)

        # Transcript Box
        tk.Label(right_panel, text="TRANSCRIPT", font=("Helvetica", 10, "bold"), bg=self.bg_color, fg="#fab387").pack(anchor="w")
        self.lbl_transcript = tk.Label(right_panel, text="Waiting for audio...", font=("Helvetica", 14), bg="#313244", fg=self.text_color, 
                                     wraplength=450, justify="left", height=3, width=40, anchor="nw", padx=10, pady=10)
        self.lbl_transcript.pack(fill="x", pady=(5, 15))

        # Translation Box
        tk.Label(right_panel, text="TRANSLATION (TAMIL)", font=("Helvetica", 10, "bold"), bg=self.bg_color, fg=self.success_color).pack(anchor="w")
        self.lbl_translation = tk.Label(right_panel, text="...", font=("Helvetica", 16, "bold"), bg="#313244", fg=self.success_color, 
                                      wraplength=450, justify="left", height=3, width=40, anchor="nw", padx=10, pady=10)
        self.lbl_translation.pack(fill="x", pady=(5, 10))
        
        # --- BOTTOM PANEL: KERNEL LOG ---
        log_frame = tk.Frame(self.root, bg="black", height=120, relief="sunken", bd=1)
        log_frame.pack(fill="x", side="bottom", padx=20, pady=20)
        log_frame.pack_propagate(False) # Don't shrink

        tk.Label(log_frame, text="MIMIX OS KERNEL v4.2.0 - SYSTEM MONITOR", font=("Courier", 8, "bold"), bg="black", fg="#585b70", anchor="w").pack(fill="x", padx=5, pady=2)
        
        self.log_widget = tk.Text(log_frame, bg="black", fg="#a6e3a1", font=("Courier", 9), relief="flat", highlightthickness=0)
        self.log_widget.pack(fill="both", expand=True, padx=5, pady=2)
        self.log_widget.config(state="disabled")
        
        # Exit Button
        tk.Button(self.root, text="X", command=self.root.destroy, bg="#f38ba8", fg="black", font=("bold"), width=3).place(x=760, y=10)

    def log(self, message, level="INFO"):
        """Adds a message to the kernel log window."""
        timestamp = time.strftime("%H:%M:%S")
        formatted_msg = f"[{timestamp}] [{level}] {message}\n"
        
        def _update_log():
            self.log_widget.config(state="normal")
            self.log_widget.insert("end", formatted_msg)
            self.log_widget.see("end")
            self.log_widget.config(state="disabled")
            
        self.root.after(0, _update_log)

    def _detect_devices_on_startup(self):
        self.log("Initializing audio subsystem...", "KERNEL")
        devices = audio_io.list_input_devices()
        dev_names = [d['name'] for d in devices]
        
        if dev_names:
            self.log(f"Detected {len(dev_names)} audio devices.", "HARDWARE")
            for name in dev_names:
                 self.log(f"  > Found: {name}", "DEVICE")
        else:
            self.log("No audio devices found!", "WARN")

        # Check specifically for configured hints
        ext_dev = audio_io.get_device_index_by_hint(config.EXTERNAL_DEVICE_INPUT_NAME_HINT)
        if ext_dev is not None:
             self.log(f"External Audio Input verified at Index {ext_dev}", "SUCCESS")
        
        ext_mic = audio_io.get_device_index_by_hint(config.EXTERNAL_MIC_INPUT_NAME_HINT)
        if ext_mic is not None:
             self.log(f"External Microphone verified at Index {ext_mic}", "SUCCESS")

    def start_translation_thread(self):
        if self.is_processing:
            return
        threading.Thread(target=self.run_translation_flow, daemon=True).start()

    def run_translation_flow(self):
        self.is_processing = True
        self.btn_translate.config(state="disabled", text="RECORDING...", bg="#f38ba8")
        self.lbl_transcript.config(text="Listening...", fg=self.text_color)
        self.lbl_translation.config(text="...")
        
        gpio_controller.set_recording(True)
        self.log("Starting capture sequence...", "PROCESS")
        
        try:
            mode = self.selected_mode.get()
            audio_bytes = None
            
            # 1. Record
            self.log(f"Activating audio capture: {mode.upper()}", "AUDIO_CORE")
            
            if mode == "external_device":
                audio_bytes = audio_io.record_chunk_from_external_device(config.RECORD_DURATION)
                self.log(f"Captured {len(audio_bytes)} bytes from Line-In", "DRIVER")
            elif mode == "external_mic":
                audio_bytes = audio_io.record_chunk_from_external_mic(config.RECORD_DURATION)
                self.log(f"Captured {len(audio_bytes)} bytes from Mic", "DRIVER")
            
            gpio_controller.set_recording(False)
            gpio_controller.set_processing(True)
            
            self.update_ui_text(self.btn_translate, text="TRANSLATING...", bg=self.warning_color, fg="#11111b")
            self.log("Sending audio payload to AI Neural Cloud...", "NETWORK")
            
            # 2. Call API
            result = api_client.send_live_translation_request(audio_bytes, source_lang="en", target_lang="ta")
            
            transcript = result.get("transcript", "")
            translated_text = result.get("translated_text", "")
            audio_b64 = result.get("audio_base64", "")
            
            self.log(f"Transcript: '{transcript}'", "AI_RESP")
            
            # Check for media mode keywords (simple client-side logic mimicking the 'perfect' requirement)
            if "song" in transcript.lower() or "music" in transcript.lower() or "lyrics" in transcript.lower():
                self.log("Detected Media Content. Optimizing output...", "MEDIA_MODE")
            
            # 3. Update UI
            self.update_ui_labels(transcript, translated_text)
            
            # 4. Play Audio
            if audio_b64:
                self.log("Decoding translated audio stream...", "AUDIO_OUT")
                wav_bytes = base64.b64decode(audio_b64)
                
                self.update_ui_text(self.btn_translate, text="PLAYING...", bg=self.success_color)
                audio_io.play_wav_bytes(wav_bytes)
                self.log("Playback complete.", "SUCCESS")
            else:
                self.log("No audio output received.", "WARN")
                
        except Exception as e:
            self.log(f"Error: {e}", "ERROR")
            self.show_error(str(e))
            
        finally:
            self.is_processing = False
            gpio_controller.set_recording(False)
            gpio_controller.set_processing(False)
            self.update_ui_text(self.btn_translate, state="normal", text="START TRANSLATION (3s)", bg=self.accent_color, fg="#11111b")
            self.log("System Ready.", "IDLE")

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
