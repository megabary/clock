# Puts everything into one file: python3 build.py strike.mp3 ../index.html
import base64, sys, os
d = os.path.dirname(os.path.abspath(__file__)); b = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
s = open(d + '/page.html', encoding='utf-8').read()
for k, v in {'%UB%': b(d + '/ubuntu-bold.woff2'), '%RQ%': b(d + '/ruqaa.woff2'), '%STRIKE%': b(sys.argv[1]), '%JS%': open(d + '/clock.js', encoding='utf-8').read()}.items(): s = s.replace(k, v)
open(sys.argv[2], 'w', encoding='utf-8').write(s); print(len(s))
