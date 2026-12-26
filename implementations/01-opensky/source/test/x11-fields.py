"""Two disposable X11 windows for the Xvfb keyboard delivery check."""
# PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
# Batch 85 | file 38 of 41
# File: test/x11-fields.py
# ZIP original bytes: 1234
# ZIP original SHA-256: 7fd7a0ef9be6eb6fdac7245459c19e1b631134ead7dbb8e102811d57d4084d92
# Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
# Original source body preserved unchanged below.
import json
import sys
import tkinter as tk

editor = tk.Tk()
other = tk.Toplevel(editor)
tabs = [0, 0]
fields = []


def record_tab(index):
    tabs[index] += 1
    return "break"


for i, window in enumerate((editor, other)):
    window.geometry(f"260x80+{40 + i * 300}+40")
    entry = tk.Entry(window)
    entry.pack()
    entry.bind("<Tab>", lambda event, index=i: record_tab(index))
    fields.append(entry)


def report():
    print(json.dumps([field.get() for field in fields] + tabs), flush=True)


def request(stream, _mask):
    line = stream.readline()
    if not line:
        editor.destroy()
        return
    command = line.strip()
    if command == "reset":
        for field in fields:
            field.delete(0, tk.END)
        tabs[:] = [0, 0]
        fields[0].focus_force()
    elif command == "switch":
        fields[1].focus_force()
    elif command != "state":
        raise ValueError("Unknown test action")
    # Round-trip through the server before reading the delivered events.
    editor.winfo_pointerxy()
    editor.after_idle(report)


editor.update()
editor.createfilehandler(sys.stdin, tk.READABLE, request)
editor.mainloop()
