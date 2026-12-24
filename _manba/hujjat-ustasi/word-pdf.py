"""Berilgan .docx larni haqiqiy Word'da PDF qiladi (faqat o'zi ochgan Word'ni yopadi): python word-pdf.py a.docx ..."""
import sys, os, subprocess, win32com.client
if 'WINWORD' in subprocess.run(['tasklist'], capture_output=True, text=True, errors='ignore').stdout.upper(): sys.exit("Word ochiq: sinov to'xtadi")
w = win32com.client.DispatchEx('Word.Application'); w.Visible = False; w.DisplayAlerts = 0
try:
    for f in map(os.path.abspath, sys.argv[1:]):
        d = w.Documents.Open(f, False, True, False); d.SaveAs2(f[:-5] + '.pdf', 17); print(os.path.basename(f), 'bet', d.ComputeStatistics(2), 'moslik', d.CompatibilityMode); d.Close(0)
finally: w.Quit(0)
