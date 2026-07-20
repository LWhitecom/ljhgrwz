import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { WORKS } from '../data/works'
import Lightbox from '../components/Lightbox'
import InfiniteMenu from '../components/InfiniteMenu.jsx'

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const items = useMemo(
    () =>
      WORKS.map((w) => ({
        image: w.src,
        title: w.title,
        description: '长按缩小，点击查看全部',
      })),
    []
  )

  return (
    <div className="min-h-screen bg-[#0b0812] text-zinc-100 flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0812]/70 border-b border-white/5">
        <div className="mx-auto w-full max-w-[1700px] px-10 h-[72px] flex items-center justify-between">
          <Link to="/home" className="flex items-center gap-3 text-sm text-zinc-300 hover:text-violet-300 transition-colors">
            <span className="w-8 h-8 rounded-full border border-white/20 grid place-items-center">←</span>
            <span className="font-zh">返回首页</span>
          </Link>
          <span className="tracking-[0.22em] text-sm font-medium text-violet-200/90">
            ALL WORKS<span className="text-violet-400">®</span>
          </span>
          <a
            href="mailto:joni255830@qq.com"
            className="font-zh text-sm px-5 py-2.5 rounded-full bg-violet-500/15 border border-violet-400/40 text-violet-200 hover:bg-violet-500 hover:text-white transition-all"
          >
            联系我 →
          </a>
        </div>
      </header>

      <main className="relative flex-1 min-h-[calc(100vh-72px)]">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
          <p className="text-violet-300 tracking-[0.3em] text-[13px]">GALLERY — 全部作品 · {WORKS.length} PIECES</p>
          <p className="mt-2 text-zinc-500 text-[13px] font-zh">拖动旋转球体浏览 · 松手自动吸附 · 点击紫色按钮放大查看</p>
        </div>
        <InfiniteMenu items={items} scale={1.0} onOpen={(i) => setLightbox(i)} />
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto w-full max-w-[1700px] px-10 py-8 flex items-center justify-between text-[13px] text-zinc-500">
          <span>© 2026 Jinhao Liang — Visual / AI / Brand Designer</span>
          <a href="mailto:joni255830@qq.com" className="hover:text-violet-300 transition-colors">
            joni255830@qq.com
          </a>
        </div>
      </footer>

      {lightbox !== null && (
        <Lightbox works={WORKS} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
      )}
    </div>
  )
}

