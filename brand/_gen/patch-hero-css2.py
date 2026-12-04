import io, re

p = 'src/styles/hero.css'
s = io.open(p, encoding='utf-8').read()

start = s.index('/* Pinned top-right of the hero')
end = s.index('/* Logo tone.')

new = """/* Centred at the foot of the hero, in normal flow beneath the proof row so it
   can never overlap the headline, the CTA row, or the fixed header. */
.hero-verified {
  position: relative;
  z-index: 20;
}

.hero-verified img {
  filter: drop-shadow(0 1px 10px rgb(0 0 0 / 0.35));
}

"""

s = s[:start] + new + s[end:]
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('patched hero.css')
