import io

p = 'src/pages/HomePage.tsx'
s = io.open(p, encoding='utf-8').read()

old_block = """        <div className="hero-verified">
          <img
            src="/Home-Stars-Certified.webp"
            alt="HomeStars verified"
            width={320}
            height={320}
            className="h-11 w-auto shrink-0 md:h-12 lg:h-14"
          />
          <p className="text-[11px] font-medium leading-snug tracking-wide text-white/90 sm:text-xs md:text-sm">
            HomeStars verified
          </p>
        </div>
"""
assert s.count(old_block) == 1, ('badge block count', s.count(old_block))
s = s.replace(old_block, "")

anchor = """          </motion.dl>
        </Container>
"""
assert s.count(anchor) == 1, ('anchor count', s.count(anchor))

new = """          </motion.dl>
          <motion.div
            {...step(5)}
            className="hero-verified mt-9 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-3 md:mt-11"
          >
            <img
              src="/Home-Stars-Certified.webp"
              alt="HomeStars verified"
              width={320}
              height={320}
              className="h-12 w-auto shrink-0 md:h-14 lg:h-16"
            />
            <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-white/85 sm:text-xs">
              HomeStars verified
            </p>
          </motion.div>
        </Container>
"""
s = s.replace(anchor, new)

io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('patched HomePage.tsx')
