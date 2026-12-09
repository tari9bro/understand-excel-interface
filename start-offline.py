import http.server
import socketserver
import webbrowser
import os

PORT = 3000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
Handler = http.server.SimpleHTTPRequestHandler

print("========================================================")
print("  🎓 مستكشف إكسل 2024 — يعمل محلياً بدون إنترنت 100%")
print("========================================================")
print(f"جاري فتح التطبيق على الرابط المحلي: http://localhost:{PORT}")
print("أغلق هذه النافذة فقط عند الانتهاء من التعلم.")

webbrowser.open(f"http://localhost:{PORT}")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nتم إيقاف الخادم المحلي. شكراً لاستخدامك مستكشف إكسل!")
