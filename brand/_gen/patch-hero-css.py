import os

p = 'src/styles/hero.css'
s = open(p, encoding='utf-8').read()
start = s.index('/* Logo tone.')
end = s.index('/* Rest state is clear.')
new = '''/* Logo tone.
   One baked artwork: pure #000000 ink on true alpha (see
   brand/_gen/key-logo.py). The tone swap is therefore a single CSS filter and
   NOT a second <img> \u2014 a second image is what used to render as a duplicate
   logo to the right of the first as the header state changed on scroll.
   Black inverted is pure white, so invert(1) is the whole dark-ground story.
   Triggers: the dark theme, the frame's scroll state
   (data-logo-tone="on-dark" while the header floats over the hero photo) and
   an explicit <Stairs4ULogo tone="on-dark">. */
.logo-ink {
  filter: invert(0);
  transition: filter 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

html.dark .logo-ink,
[data-logo-tone="on-dark"] .logo-ink,
[data-logo="on-dark"] .logo-ink {
  filter: invert(1);
}

@media (prefers-reduced-motion: reduce) {
  .logo-ink {
    transition: none;
  }
}

'''
s = s[:start] + new + s[end:]
open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('hero.css patched')
