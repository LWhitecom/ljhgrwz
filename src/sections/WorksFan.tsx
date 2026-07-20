import { useState } from 'react'
import { Link } from 'react-router'
import { WORKS } from '../data/works'
import Lightbox from '../components/Lightbox'
import TiltedCard from '../components/TiltedCard'
import BorderGlow from '../components/BorderGlow'

/** Fan-style carousel: center card upright, sides tilted away — per reference */
export default function WorksFan() {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const n = WORKS.length

  // visible window: -2..2 around active
  const slots = [-2, -1, 0, 1, 2].map((off) => ({
    off,
    idx: (active + off + n) % n,
  }))

  return (
    <section id="works" className="soft-motion-bg relative py-32 border-t border-white/5 overflow-hidden">
      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[46vw] h-[46vw] rounded-full bg-violet-700/12 blur-[170px] left-1/2 -translate-x-1/2 top-[8%]" />
      </div>

      <div className="relative mx-auto max-w-[1700px] px-10">
        <div className="text-center mb-4 reveal">
          <p className="text-violet-300 tracking-[0.3em] text-sm">SELECTED WORKS — 精选项目</p>
        </div>

        {/* fan of cards */}
        <div className="reveal relative h-[460px] md:h-[520px] flex items-center justify-center select-none">
          {slots.map(({ off, idx }) => {
            const w = WORKS[idx]
            const abs = Math.abs(off)
            return (
              <button
                key={`${idx}-${off}`}
                onClick={() => (off === 0 ? setLightbox(idx) : setActive(idx))}
                className="works-fan-card absolute cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: off === 0 ? 'min(340px, 24vw)' : 'min(280px, 20vw)',
                  aspectRatio: '3 / 3.6',
                  transform: `translateX(${off * 62}%) rotate(${off * 9}deg) translateY(${abs * 26}px) scale(${1 - abs * 0.1})`,
                  zIndex: 10 - abs,
                  opacity: 1 - abs * 0.28,
                }}
              >
                <BorderGlow
                  className="w-full h-full"
                  edgeSensitivity={30}
                  glowColor="265 85 70"
                  backgroundColor="#0b0812"
                  borderRadius={15}
                  glowRadius={28}
                  glowIntensity={1.05}
                  coneSpread={25}
                  colors={['#a78bfa', '#e879f9', '#7c3aed']}
                >
                  <TiltedCard
                  imageSrc={w.src}
                  altText={w.title}
                  captionText={w.title}
                  containerHeight="100%"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={off === 0 ? 12 : 7}
                  scaleOnHover={off === 0 ? 1.08 : 1.04}
                  showMobileWarning={false}
                  showTooltip
                  displayOverlayContent
                  overlayContent={
                    <div className="w-full h-full flex flex-col justify-end">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent rounded-[15px] pointer-events-none" />
                      {off === 0 && (
                        <div className="relative pb-5 text-center">
                          <span className="text-[12px] tracking-[0.25em] text-white/90 bg-black/45 backdrop-blur px-4 py-2 rounded-full border border-white/20 whitespace-nowrap">
                            {w.series.toUpperCase()} ✓ TAP TO OPEN
                          </span>
                        </div>
                      )}
                    </div>
                  }
                />
                </BorderGlow>
              </button>
            )
          })}

          {/* arrows */}
          <button
            onClick={() => setActive((active - 1 + n) % n)}
            className="absolute left-[6%] z-20 w-12 h-12 rounded-full border border-white/20 bg-[#0b0812]/60 backdrop-blur text-zinc-100 hover:bg-violet-500 hover:border-violet-500 transition-all"
            aria-label="Previous work"
          >
            ←
          </button>
          <button
            onClick={() => setActive((active + 1) % n)}
            className="absolute right-[6%] z-20 w-12 h-12 rounded-full border border-white/20 bg-[#0b0812]/60 backdrop-blur text-zinc-100 hover:bg-violet-500 hover:border-violet-500 transition-all"
            aria-label="Next work"
          >
            →
          </button>
        </div>

        {/* title + CTA */}
        <div className="text-center mt-14 reveal">
          <h2 className="text-[clamp(2.2rem,3.8vw,3.8rem)] font-semibold leading-tight">
            View <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">all works</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-[15px]">
            {String(n).padStart(2, '0')} pieces across four visual series — click any card to browse.
          </p>
          <Link
            to="/gallery"
            className="mt-8 inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-white text-[#160b26] text-sm font-medium hover:bg-violet-200 transition-colors"
          >
            Click to see
            <span className="w-9 h-9 rounded-full bg-[#160b26] text-violet-300 grid place-items-center">→</span>
          </Link>
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox works={WORKS} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
      )}
    </section>
  )
}



