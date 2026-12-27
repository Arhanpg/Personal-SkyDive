"""A plain window that writes down when each click reaches it (time.monotonic, which on macOS is mach_absolute_time,
the clock voice_click_real.py measures on). Usage: click_target.py LOG X Y WIDTH HEIGHT"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: qa/replay/click_target.py
# Role: Desktop action execution, input injection, command parsing or control surface.
# Declarations: callables: clicked
# Imports/dependencies detected: json, sys, time, tkinter
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import json
import sys
import time
import tkinter

log, x, y, w, h = sys.argv[1], *map(int, sys.argv[2:6])
root = tkinter.Tk()
root.title("openSkydive click target")
root.geometry(f"{w}x{h}+{x}+{y}")
root.attributes("-topmost", True)
label = tkinter.Label(root, text="openSkydive voice bench: clicks land here", bg="#ddeeff")
label.pack(fill="both", expand=True)
count = 0


def clicked(event):
    global count
    t = time.monotonic()
    count += 1
    with open(log, "a") as f:
        f.write(json.dumps({"t": t, "n": count}) + "\n")
    label.config(text=f"clicks: {count}")


root.bind_all("<ButtonPress-1>", clicked)
root.mainloop()
