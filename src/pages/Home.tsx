import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUp, ArrowUpRight, Briefcase, Check, Copy, Images, Mail, MapPin, Sparkles } from 'lucide-react'
import WorksFan from '../sections/WorksFan'
import BorderGlow from '../components/BorderGlow'

const asset = (name: string) => `./assets/${encodeURIComponent(name)}`

const GLOW = {
  glowColor: '265 85 70',
  colors: ['#a78bfa', '#e879f9', '#7c3aed'],
}

const NAV = [
  { label: '首页', href: '#hero' },
  { label: '关于', href: '#about' },
  { label: '作品', href: '#works' },
  { label: '优势', href: '#strengths' },
  { label: '联系', href: '#contact' },
]

const STATS = [
  { value: '04', label: 'Visual Series' },
  { value: '30+', label: 'Original Works' },
  { value: '03', label: 'Style Tracks' },
  { value: '100%', label: 'Full-pipeline Delivery' },
]

const STRENGTHS = [
  { title: 'AI Visual Creation', zh: 'AI 视觉创作', text: 'Hyperreal bionics, chrome metal, Y2K cyber and film-grade rendering.' },
  { title: 'Fine Art Foundation', zh: '视觉美术基础', text: 'Hand-drawn anatomy, costume design and narrative composition.' },
  { title: 'Post-production', zh: '视觉后期', text: 'Layered grading, atmosphere tuning and commercial-grade finishing.' },
  { title: 'Aesthetic Direction', zh: '审美与策划', text: 'IP derivatives, brand tonality and storyboard narrative.' },
]

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('reveal-visible')),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return ref
}

export default function Home() {
  const rootRef = useReveal()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('joni255830@qq.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be unavailable in some browser contexts.
    }
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0b0812] text-zinc-100 overflow-x-clip">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#0b0812]/60 border-b border-white/5">
        <div className="mx-auto max-w-[1700px] px-6 md:px-10 h-[72px] flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-500 grid place-items-center text-[13px] font-bold text-[#0b0812]">L</span>
            <span className="tracking-[0.22em] text-sm font-medium text-violet-200/90">JINHAO LIANG<span className="text-violet-400">®</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-9 font-zh text-[15px] text-zinc-300">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-violet-300 transition-colors tracking-wide">{item.label}</a>
            ))}
          </nav>
          <a href="mailto:joni255830@qq.com" className="font-zh text-sm px-5 py-2.5 rounded-full bg-violet-500/15 border border-violet-400/40 text-violet-200 hover:bg-violet-500 hover:text-white hover:border-violet-500 transition-all">
            联系我 →
          </a>
        </div>
      </header>

      <section id="hero" className="relative h-screen min-h-[760px] overflow-hidden grain">
        <div className="absolute inset-0">
          <img src={asset('首屏背景图.png')} alt="" className="w-full h-full object-cover animate-kenburns" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0812]/72 via-[#0b0812]/36 to-[#0b0812]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0812]/82 via-transparent to-[#0b0812]/40" />
        </div>
        <div className="absolute -inset-1/4 pointer-events-none">
          <div className="absolute w-[55vw] h-[55vw] rounded-full bg-violet-600/20 blur-[140px] animate-drift left-[8%] top-[10%]" />
          <div className="absolute w-[40vw] h-[40vw] rounded-full bg-fuchsia-700/15 blur-[160px] animate-drift right-[4%] bottom-[6%]" style={{ animationDelay: '-9s' }} />
        </div>
        <div className="relative z-10 mx-auto max-w-[1700px] px-6 md:px-10 h-full flex flex-col justify-end pb-24">
          <p className="reveal flex items-center gap-3 text-violet-300/90 tracking-[0.3em] text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 inline-block" />
            VISUAL DESIGNER · AI DESIGNER · BRAND DESIGNER
          </p>
          <h1 className="reveal font-semibold leading-[0.98] tracking-tight text-[clamp(3.2rem,7.2vw,7.5rem)]">
            Crafting Visual<br />
            <span className="text-outline">Narratives</span> with<br />
            AI <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">&amp;</span> Imagination.
          </h1>
          <div className="reveal mt-10 flex items-end justify-between gap-10 flex-wrap">
            <p className="max-w-[560px] text-zinc-300/90 text-[17px] leading-relaxed">
              Hi, I'm <span className="text-violet-200 font-medium">Jinhao Liang</span> — I fuse ACG culture, retro-mecha aesthetics and cinematic photography language into differentiated visual works.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-white/10 bg-[#0b0812]/40 backdrop-blur-sm overflow-hidden py-3.5">
          <div className="flex whitespace-nowrap animate-marquee text-[13px] tracking-[0.35em] text-violet-200/60">
            {[0, 1].map((loop) => (
              <span key={loop} className="flex shrink-0">
                {['HYPERREAL BIONIC', 'Y2K RETRO-MECHA', 'CHROME SURREALISM', 'CINEMATIC PHOTOGRAPHY', 'BRAND VISUAL', 'IP DERIVATIVE'].map((text) => (
                  <span key={text} className="mx-8 flex items-center gap-8">{text} <span className="text-violet-400">✓</span></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="soft-motion-bg relative py-28 md:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[36vw] h-[36vw] rounded-full bg-violet-700/10 blur-[150px] left-[-8%] top-[20%]" />
          <div className="absolute w-[30vw] h-[30vw] rounded-full bg-fuchsia-600/10 blur-[130px] right-[-10%] bottom-[12%]" />
        </div>
        <div className="relative mx-auto max-w-[1700px] px-6 md:px-10 grid lg:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="reveal text-violet-300 tracking-[0.3em] text-sm mb-5">ABOUT — 关于我</p>
            <h2 className="reveal text-[clamp(2rem,3.4vw,3.4rem)] font-semibold leading-tight mb-8">
              An AI-native visual designer obsessed with <span className="text-violet-300">craft &amp; atmosphere.</span>
            </h2>
            <div className="reveal space-y-5 text-zinc-300/90 leading-relaxed text-[16.5px] max-w-[680px]">
              <p>我拥有完整的 AI 视觉创作流程，聚焦仿生角色、趋势插画、赛博机械与电影感商业摄影等方向。</p>
              <p>从概念策划、构图、灯光、材质、色彩到后期精修，都可以独立推进，并保持统一的审美气质。</p>
            </div>
            <div className="reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-zinc-400">
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> b. 2003.11 — China</span>
              <a href="mailto:joni255830@qq.com" className="flex items-center gap-2 hover:text-violet-300 transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> joni255830@qq.com</a>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> Open for freelance &amp; collaboration</span>
            </div>
            <div className="reveal mt-12">
              <BorderGlow edgeSensitivity={30} glowColor={GLOW.glowColor} backgroundColor="#100b1a" borderRadius={16} glowRadius={24} glowIntensity={0.9} coneSpread={25} colors={GLOW.colors}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="bg-[#100b1a] px-5 py-7">
                      <div className="text-3xl font-semibold bg-gradient-to-br from-violet-200 to-fuchsia-400 bg-clip-text text-transparent">{stat.value}</div>
                      <div className="mt-2 text-[12px] tracking-wide text-zinc-400 leading-snug">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </BorderGlow>
            </div>
          </div>
          <div className="lg:col-span-6 reveal">
            <div className="relative mx-auto max-w-[560px]">
              <BorderGlow edgeSensitivity={28} glowColor={GLOW.glowColor} backgroundColor="#120a22" borderRadius={32} glowRadius={36} glowIntensity={0.9} coneSpread={24} colors={GLOW.colors}>
                <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#241744] via-[#1a1032] to-[#120a22]">
                  <div className="absolute inset-0 pointer-events-none"><div className="absolute w-[70%] h-[45%] rounded-full bg-violet-500/25 blur-[90px] left-1/2 -translate-x-1/2 top-[12%]" /></div>
                  <img src="./assets/portrait.png" alt="Jinhao Liang" className="relative w-full object-cover" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2rem]" />
                </div>
              </BorderGlow>
              <div className="hidden xl:block animate-floaty absolute -left-24 top-10 w-[240px]">
                <BorderGlow edgeSensitivity={34} glowColor={GLOW.glowColor} backgroundColor="rgba(167, 139, 250, 0.95)" borderRadius={16} glowRadius={20} glowIntensity={1} coneSpread={28} colors={['#c4b5fd', '#f0abfc', '#8b5cf6']} className="backdrop-blur p-5 text-[#160b26]">
                  <div className="w-9 h-9 rounded-full bg-[#160b26]/15 grid place-items-center text-lg mb-3">✓</div><p className="text-[12px] opacity-70">Now Available</p><p className="font-semibold text-[15.5px] leading-snug mt-0.5">Visual · AI · Brand Designer</p><p className="text-[12px] mt-1.5 opacity-70">China · Freelance / Collab</p><span className="absolute bottom-4 right-4 w-7 h-7 rounded-full bg-[#160b26] text-violet-300 grid place-items-center text-sm">→</span>
                </BorderGlow>
              </div>
              <div className="hidden xl:block animate-floaty absolute -right-20 top-32 w-[250px]" style={{ animationDelay: '-2s' }}>
                <BorderGlow edgeSensitivity={34} glowColor={GLOW.glowColor} backgroundColor="rgba(27, 18, 48, 0.9)" borderRadius={16} glowRadius={20} glowIntensity={1} coneSpread={28} colors={GLOW.colors} className="backdrop-blur p-5">
                  <p className="text-[12px] text-violet-300/80">Latest Series</p><p className="font-semibold text-[15.5px] leading-snug mt-1 text-zinc-100">JOJO Hyperreal Bionic — 9 works ✓</p><div className="mt-3.5 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-violet-500 grid place-items-center text-[10px] text-white">✓</span><div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden"><div className="h-full w-[85%] rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" /></div><span className="w-5 h-5 rounded-full border border-white/25" /></div><div className="mt-1.5 flex justify-between text-[10.5px] text-zinc-500"><span>Concept</span><span>Final output</span></div>
                </BorderGlow>
              </div>
              <div className="hidden xl:block animate-floaty absolute -left-28 bottom-16 w-[270px]" style={{ animationDelay: '-4s' }}>
                <BorderGlow edgeSensitivity={34} glowColor={GLOW.glowColor} backgroundColor="rgba(21, 9, 43, 0.95)" borderRadius={16} glowRadius={20} glowIntensity={1} coneSpread={28} colors={GLOW.colors} className="backdrop-blur p-5"><div className="flex items-center gap-3.5"><span className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-300/30 grid place-items-center text-violet-300">✓</span><div><p className="text-[11.5px] text-zinc-500">Reach me at</p><p className="font-semibold text-[14.5px] text-zinc-100">joni255830@qq.com</p></div><span className="ml-auto w-8 h-8 rounded-full bg-violet-400 text-[#160b26] grid place-items-center text-sm">→</span></div></BorderGlow>
              </div>
              <div className="hidden xl:block animate-floaty absolute -right-16 bottom-40 w-[180px]" style={{ animationDelay: '-1s' }}>
                <BorderGlow edgeSensitivity={34} glowColor={GLOW.glowColor} backgroundColor="#ede9fe" borderRadius={16} glowRadius={20} glowIntensity={1} coneSpread={28} colors={['#c4b5fd', '#f0abfc', '#8b5cf6']} className="p-5 text-[#160b26]"><p className="text-[12.5px] leading-snug opacity-70">Original works<br />this year</p><p className="text-5xl font-bold mt-2">30<span className="text-violet-500">+</span></p></BorderGlow>
              </div>
              <div className="absolute -right-28 top-[52%] w-24 h-40 bg-violet-500/80 rounded-tl-[2.5rem] -z-10" />
            </div>
          </div>
        </div>
      </section>
      <WorksFan />

      <section id="strengths" className="soft-motion-bg relative py-28 md:py-32 border-t border-white/5 overflow-hidden">
        <div className="relative mx-auto max-w-[1700px] px-6 md:px-10">
          <div className="reveal">
            <BorderGlow edgeSensitivity={26} glowColor={GLOW.glowColor} backgroundColor="#0b0812" borderRadius={40} glowRadius={44} glowIntensity={1} coneSpread={22} colors={GLOW.colors}>
              <div className="relative rounded-[2.5rem] overflow-hidden min-h-[560px] md:min-h-[640px] flex items-center grain">
                <img src="./assets/strengths-retro-western.png" alt="Retro western portrait" className="strengths-retro-image absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b0812]/88 via-[#0b0812]/44 to-[#0b0812]/8" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0812]/68 via-transparent to-[#0b0812]/18" />
                <div className="strengths-frost-vignette absolute inset-0" />
                <span className="absolute top-8 left-8 md:left-10 text-[12px] tracking-[0.35em] text-violet-200/90">✓ CAPABILITIES — 个人优势</span>
                <span className="absolute bottom-8 left-8 md:left-10 flex items-center gap-2.5 text-[13px] text-zinc-300/90"><span className="w-2 h-2 rounded-full bg-violet-400" /> Based in China · Working worldwide</span>
                <span className="absolute bottom-8 right-10 hidden md:flex items-center gap-3 rounded-full bg-black/40 backdrop-blur border border-white/15 pl-1.5 pr-5 py-1.5"><img src="./assets/portrait.png" alt="" className="w-9 h-9 rounded-full object-cover bg-violet-900/60" /><span className="text-[13px] text-zinc-200 leading-tight">Jinhao Liang<br /><span className="text-zinc-400 text-[11px]">Visual · AI · Brand Designer</span></span></span>
                <div className="relative z-10 px-8 md:px-20 py-28 max-w-[900px]">
                  <h2 className="font-semibold leading-[1.04] tracking-tight text-[clamp(2.4rem,4.6vw,4.8rem)]">Fluent in brush,<br />fluent in <img src="./assets/strengths-retro-western.png" alt="" className="inline-block h-[0.9em] w-[2.2em] rounded-full object-cover align-[-0.12em] border border-white/30 mx-1" /> algorithm.</h2>
                  <p className="mt-7 max-w-[520px] text-zinc-300/95 text-[16.5px] leading-relaxed">A designer who pairs a hand-drawn fine-art foundation with a mature full-pipeline AI workflow — turning wild concepts into polished, commercial-grade visuals.</p>
                </div>
              </div>
            </BorderGlow>
          </div>
          <p className="reveal mt-20 md:mt-24 max-w-[1100px] text-[clamp(1.7rem,2.9vw,2.9rem)] font-medium leading-snug">I work across <span className="text-violet-300">four disciplines at once</span><span className="text-zinc-500"> — so every project moves from blank canvas to final frame </span>without losing its soul.</p>
          <div className="reveal mt-16 grid md:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
            {STRENGTHS.map((item, index) => (
              <div key={item.title} className="group border-b lg:border-b-0 lg:border-r last:border-r-0 border-white/10 hover:bg-violet-500/[0.06] transition-colors">
                <BorderGlow edgeSensitivity={30} glowColor={GLOW.glowColor} backgroundColor="transparent" borderRadius={0} glowRadius={22} glowIntensity={0.9} coneSpread={26} colors={GLOW.colors} className="border-glow-flush h-full"><div className="px-8 py-10 h-full"><div className="flex items-baseline justify-between mb-6"><span className="text-outline text-3xl font-bold">{String(index + 1).padStart(2, '0')}</span><span className="font-zh text-[12px] text-zinc-500 group-hover:text-violet-300 transition-colors">{item.zh}</span></div><h3 className="text-lg font-semibold mb-3">{item.title}</h3><p className="text-zinc-400 leading-relaxed text-[13.5px]">{item.text}</p></div></BorderGlow>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative min-h-screen flex flex-col justify-between overflow-hidden grain border-t border-white/5">
        <div className="absolute inset-0">
          <img src={asset('空山基机械赛博超现实系列10.png')} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0812] via-[#0b0812]/82 to-[#0b0812]" />
          <div className="absolute w-[50vw] h-[50vw] rounded-full bg-violet-600/15 blur-[160px] left-1/2 -translate-x-1/2 top-1/3" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1700px] px-6 md:px-10 pt-32 md:pt-36 flex-1">
          <p className="reveal text-violet-300 tracking-[0.3em] text-sm">GET IN TOUCH — 联系我</p>
          <div className="reveal mt-6 flex flex-wrap items-end justify-between gap-8">
            <h2 className="font-semibold leading-[1.02] tracking-tight text-[clamp(2.6rem,5.4vw,5.4rem)]">
              Let's create<br />something <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">unreal.</span>
            </h2>
            <p className="max-w-[420px] text-zinc-400 leading-relaxed pb-2">Open to brand visual, IP derivative, commercial portrait and trend-art illustration projects.</p>
          </div>

          <div className="reveal mt-14 grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#14101f] min-h-[560px]">
                <img src="./assets/contact-portrait.jpg" alt="Jinhao Liang portrait" className="absolute inset-0 w-full h-full object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#14101f] to-transparent" />
                <Sparkles className="absolute top-5 left-5 text-white/85" size={22} />
              </div>
              <div className="rounded-[24px] border border-white/10 bg-[#14101f]/90 p-7 space-y-6">
                <Info icon={<Mail size={14} />} label="CONTACT" value="joni255830@qq.com" />
                <Info icon={<MapPin size={14} />} label="LOCATION" value="China · Working worldwide" />
                <Info icon={<Briefcase size={14} />} label="SERVICES" value="Brand Visual · IP Derivative · Commercial Portrait · Trend Illustration" />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7 rounded-[28px] border border-white/10 bg-[#14101f]/92 p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-[20px] bg-[#f4f2fa] text-[#160b26] p-6">
                  <p className="text-[13px] font-medium opacity-60">合作方向 / Services</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Brand Visual', 'IP Derivative', 'Commercial Portrait', 'Trend Illustration'].map((item) => (
                      <span key={item} className="rounded-full border border-[#160b26]/15 bg-[#160b26]/[0.05] px-3.5 py-1.5 text-[12.5px] font-medium">{item}</span>
                    ))}
                  </div>
                </div>
                <a href="mailto:joni255830@qq.com" className="group rounded-[20px] bg-violet-400 text-[#160b26] p-6 flex flex-col justify-between hover:bg-violet-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <p className="text-[13px] font-medium opacity-60">平均响应时间 / Response</p>
                    <span className="w-9 h-9 rounded-full bg-[#160b26] text-violet-300 grid place-items-center"><ArrowUpRight size={16} /></span>
                  </div>
                  <p className="mt-6 text-5xl font-bold tracking-tight">≤24<span className="text-2xl align-top">h</span></p>
                </a>
                <Link to="/showcase" aria-label="Show myself" className="group md:col-span-2 relative min-h-[340px] rounded-[20px] overflow-hidden bg-white text-[#160b26] shadow-2xl shadow-violet-950/30">
                  <img src="./assets/graffiti_poster_v2.png" alt="Jinhao graffiti poster" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160b26]/35 via-transparent to-transparent" />
                  <span className="absolute left-6 bottom-6 inline-flex items-center gap-2 rounded-full bg-[#160b26] text-violet-200 px-6 py-3 text-[15px] font-semibold shadow-xl shadow-[#160b26]/25 transition-colors group-hover:bg-violet-950">
                    show myself <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="reveal mt-6 flex items-center justify-between rounded-full border border-white/12 bg-[#14101f]/80 backdrop-blur px-5 py-3.5">
            <div className="flex items-center gap-3">
              <a href="mailto:joni255830@qq.com" aria-label="Send email" className="w-11 h-11 grid place-items-center rounded-full border border-white/12 text-zinc-300 hover:text-violet-300 hover:border-violet-400/50 transition-colors"><Mail size={17} /></a>
              <button onClick={copyEmail} aria-label="Copy email address" className="w-11 h-11 grid place-items-center rounded-full border border-white/12 text-zinc-300 hover:text-violet-300 hover:border-violet-400/50 transition-colors">{copied ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}</button>
              <Link to="/gallery" aria-label="Open gallery" className="w-11 h-11 grid place-items-center rounded-full border border-white/12 text-zinc-300 hover:text-violet-300 hover:border-violet-400/50 transition-colors"><Images size={17} /></Link>
              <a href="#hero" aria-label="Back to top" className="w-11 h-11 grid place-items-center rounded-full border border-white/12 text-zinc-300 hover:text-violet-300 hover:border-violet-400/50 transition-colors"><ArrowUp size={17} /></a>
            </div>
            <a href="mailto:joni255830@qq.com" className="hidden sm:flex items-center gap-2 rounded-full bg-white text-[#160b26] pl-6 pr-5 py-3 text-sm font-medium hover:bg-violet-200 transition-colors">联系我 <ArrowUpRight size={16} /></a>
          </div>
        </div>

        <footer className="relative z-10 border-t border-white/10 mt-20">
          <div className="mx-auto max-w-[1700px] px-6 md:px-10 py-8 flex items-center justify-between text-[13px] text-zinc-500">
            <span>© 2026 Jinhao Liang — Visual / AI / Brand Designer</span>
            <span className="tracking-[0.25em]">DESIGNED WITH AI ✓</span>
          </div>
        </footer>
      </section>
    </div>
  )
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[12px] tracking-[0.18em] text-zinc-500 mb-1.5">
        <span className="text-violet-300">{icon}</span> {label}
      </p>
      <p className="text-zinc-100 font-medium text-[15.5px] leading-relaxed">{value}</p>
    </div>
  )
}
