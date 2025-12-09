import logging
import tkinter as tk
from pi_client.ui.touchscreen_ui import MimixApp

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')

def main():
    root = tk.Tk()
    app = MimixApp(root)
    root.mainloop()

if __name__ == "__main__":
    main()
