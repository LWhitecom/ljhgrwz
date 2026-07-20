import { Link } from 'react-router'
import { ArrowLeft, Mouse, Sparkles } from 'lucide-react'
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack'
import './Showoff.css'

const SHOWCASES = [
  {
    image: './assets/showoff-01-fallen-angels.png',
    label: '01',
    title: 'Fallen Angels',
    tone: 'Black-and-white collage / red signature / editorial poster',
  },
  {
    image: './assets/showoff-02-manga.png',
    label: '02',
    title: 'Eternal Lyra',
    tone: 'Manga spread / clean white / violet identity system',
  },
  {
    image: './assets/showoff-03-arcade.png',
    label: '03',
    title: 'Leviathan',
    tone: 'Arcade color / pixel rhythm / pop visual language',
  },
  {
    image: './assets/showoff-04-esports.png',
    label: '04',
    title: 'Alpha Desu',
    tone: 'Esports key visual / tactical collage / high-impact contrast',
  },
  {
    image: './assets/showoff-05-dark-portfolio.png',
    label: '05',
    title: 'Character Portfolio',
    tone: 'Dark portfolio / cinematic monochrome / restrained typography',
  },
]

export default function Showoff() {
  return (
    <main className="stack-page">
      <div className="stack-atmosphere" aria-hidden="true" />
      <header className="stack-header">
        <Link to="/home" className="stack-back" aria-label="Back to home">
          <ArrowLeft size={17} />
          <span>Back Home</span>
        </Link>
        <div className="stack-title">
          <Sparkles size={15} />
          <span>SHOW OFF YOUR WEBPAGE</span>
        </div>
        <div className="stack-hint" aria-label="Scroll to explore">
          <Mouse size={16} />
          <span>Scroll</span>
        </div>
      </header>

      <section className="stack-stage" aria-label="Show off webpage image stack">
        <ScrollStack
          className="showoff-scroll-stack"
          itemDistance={112}
          itemScale={0.032}
          itemStackDistance={34}
          stackPosition="16%"
          scaleEndPosition="7%"
          baseScale={0.82}
          rotationAmount={0.35}
          blurAmount={0.5}
        >
          {SHOWCASES.map((item) => (
            <ScrollStackItem key={item.title} itemClassName="showoff-stack-card">
              <img src={item.image} alt={item.title} className="showoff-stack-image" />
              <div className="showoff-card-shade" />
              <div className="showoff-card-meta">
                <span>{item.label}</span>
                <strong>{item.title}</strong>
                <p>{item.tone}</p>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>
    </main>
  )
}

