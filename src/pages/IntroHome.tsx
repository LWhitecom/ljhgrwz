import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { SkipBack, SkipForward, Repeat, Shuffle } from 'lucide-react'
import Home from './Home'
import './IntroHome.css'

export default function IntroHome() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<'intro' | 'entering'>('intro')

  useEffect(() => {
    if (window.sessionStorage.getItem('intro-seen') === 'true') {
      navigate('/home', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    if (phase !== 'entering') return
    window.sessionStorage.setItem('intro-seen', 'true')
    const timer = window.setTimeout(() => navigate('/home', { replace: true }), 920)
    return () => window.clearTimeout(timer)
  }, [phase, navigate])

  return (
    <main className={`intro-stage ${phase === 'entering' ? 'is-entering' : ''}`}>
      {phase === 'entering' && (
        <div className="intro-home-underlay" aria-hidden="true">
          <Home />
        </div>
      )}

      <div className="intro-paper" aria-hidden="true" />
      <section className="record-player" aria-label="Personal website entrance">
        <div className="album-set" aria-hidden="true">
          <div className="vinyl-disc">
            <div className="vinyl-ring vinyl-ring-a" />
            <div className="vinyl-ring vinyl-ring-b" />
            <div className="vinyl-label" />
          </div>
          <div className="album-cover">
            <img src="./assets/intro-album-cover.png" alt="Jinhao Liang album cover" />
            <div className="album-cover-top">
              <span />
              <small>Jinhao Visual Ent.</small>
            </div>
            <div className="album-cover-title">
              <strong>LOVE YOURSELF :</strong>
              <span>ANSWER</span>
            </div>
            <small className="album-year">2026</small>
          </div>
        </div>

        <div className="player-controls" aria-label="Intro controls">
          <button className="ghost-control" aria-label="Shuffle" type="button">
            <Shuffle size={24} strokeWidth={2.4} />
          </button>
          <button className="ghost-control" aria-label="Previous" type="button">
            <SkipBack size={24} fill="currentColor" strokeWidth={2.4} />
          </button>
          <button
            className="enter-button"
            aria-label="Enter personal website"
            type="button"
            onClick={() => setPhase('entering')}
          >
            <span className="pause-bars" aria-hidden="true"><i /><i /></span>
          </button>
          <button className="ghost-control" aria-label="Next" type="button">
            <SkipForward size={24} fill="currentColor" strokeWidth={2.4} />
          </button>
          <button className="ghost-control" aria-label="Repeat" type="button">
            <Repeat size={24} strokeWidth={2.4} />
          </button>
        </div>

        <div className="player-time" aria-hidden="true">
          <span>3:14</span>
          <div className="progress-track"><i /></div>
          <span>4:35</span>
        </div>
        <p className="enter-copy">点击播放键进入</p>
      </section>
    </main>
  )
}
