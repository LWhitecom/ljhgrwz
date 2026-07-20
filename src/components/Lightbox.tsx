import { useEffect, useCallback } from 'react'
import type { Work } from '../data/works'

interface Props {
  works: Work[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function Lightbox({ works, index, onClose, onNavigate }: Props) {
  const prev = useCallback(
    () => onNavigate((index - 1 + works.length) % works.length),
    [index, works.length, onNavigate]
  )
  const next = useCallback(
    () => onNavigate((index + 1) % works.length),
    [index, works.length, onNavigate]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  const w = works[index]

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#070510]/92 backdrop-blur-xl flex flex-col"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-8 md:px-14 py-6 text-sm">
        <div>
          <p className="text-violet-300 tracking-[0.25em] text-[11px]">{w.series.toUpperCase()}</p>
          <p className="text-zinc-200 mt-1 font-medium">{w.title}</p>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-zinc-500 tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
          </span>
          <button
            onClick={onClose}
            className="w-11 h-11 rounded-full border border-white/20 text-zinc-200 hover:bg-violet-500 hover:border-violet-500 transition-all text-lg"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      </div>

      <div
        className="flex-1 min-h-0 flex items-center justify-center px-20 md:px-32 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={w.src}
          src={w.src}
          alt={w.title}
          className="max-h-full max-w-full object-contain rounded-2xl shadow-[0_40px_120px_-30px_rgba(139,92,246,0.4)] border border-white/10"
        />
      </div>

      <div className="flex items-center justify-center gap-5 pb-10" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={prev}
          className="w-12 h-12 rounded-full border border-white/20 text-zinc-100 hover:bg-violet-500 hover:border-violet-500 transition-all"
          aria-label="Previous"
        >
          ←
        </button>
        <span className="font-zh text-[13px] text-zinc-500">{w.seriesZh}</span>
        <button
          onClick={next}
          className="w-12 h-12 rounded-full bg-violet-500 text-white hover:bg-violet-400 transition-all"
          aria-label="Next"
        >
          →
        </button>
      </div>
    </div>
  )
}
