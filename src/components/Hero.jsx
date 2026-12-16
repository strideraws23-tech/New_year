import { useState } from 'react'
import Snow from './Snow'
import SnowGlobe from './SnowGlobe'
import { ArrowDown, Gift, Heart, Sparkles, Star } from './Icons'

function seeded(index, salt = 0) {
  const x = Math.sin((index + 1 + salt) * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const STARS = Array.from({ length: 34 }, (_, index) => ({
  left: seeded(index, 1) * 100,
  top: seeded(index, 2) * 72,
  size: 1.5 + seeded(index, 3) * 3,
  duration: 2.4 + seeded(index, 4) * 3.6,
  delay: -(seeded(index, 5) * 6),
  gold: index % 5 === 0,
}))

const HOLIDAY_TOC = [
  { id: 'funny', no: '01', label: 'LOLs' },
  { id: 'mystery', no: '02', label: 'Mystery' },
  { id: 'spooky', no: '03', label: 'Mild screams' },
  { id: 'shayari', no: '04', label: 'Shayari' },
  { id: 'wish', no: '05', label: 'Warm fuzzies' },
]

const VALENTINE_TOC = [
  { id: 'valentine', no: '01', label: 'Love desk' },
  { id: 'funny', no: '02', label: 'LOLs' },
  { id: 'mystery', no: '03', label: 'Mystery' },
  { id: 'spooky', no: '04', label: 'Mild screams' },
  { id: 'shayari', no: '05', label: 'Shayari' },
  { id: 'wish', no: '06', label: 'Warm fuzzies' },
]

export default function Hero({ recipient, occasion }) {
  const [shakes, setShakes] = useState(0)
  const isValentine = occasion === 'valentine'
  const occasionUrl = new URL(window.location.href)

  occasionUrl.searchParams.set('occasion', isValentine ? 'holiday' : 'valentine')
  occasionUrl.hash = 'top'
  const occasionHref = `${occasionUrl.pathname}${occasionUrl.search}${occasionUrl.hash}`

  return (
    <section id="top" className="hero">
      <div className="hero-aurora hero-aurora-a" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-b" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-c" aria-hidden="true" />

      <div className="starfield" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            className={`star-dot ${star.gold ? 'is-gold' : ''}`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--dur': `${star.duration}s`,
              '--delay': `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {isValentine ? (
        <div className="hero-hearts" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index} style={{ '--heart-x': `${5 + ((index * 37) % 92)}%`, '--heart-delay': `${-(index % 7) * 0.8}s`, '--heart-duration': `${7 + (index % 5)}s` }}>♥</span>
          ))}
        </div>
      ) : (
        <Snow count={38} seed={11} />
      )}

      <svg className="hero-hills" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150 C240 74 430 180 720 124 C990 72 1150 158 1440 96 L1440 220 L0 220 Z" fill="#0a1a31" opacity="0.85" />
        <path d="M0 184 C260 122 500 190 800 154 C1080 122 1250 176 1440 146 L1440 220 L0 220 Z" fill="#081426" />
      </svg>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <Star />
            A tiny corner of the internet, wrapped just for you
          </p>

          {isValentine ? (
            <h1 className="hero-title">
              <span className="hero-line">
                Happy <em className="hero-em-gold">Valentine&apos;s</em>
              </span>
              <span className="hero-line">
                <span className="hero-amp">&amp;</span> One Big Heart,
              </span>
              <span className="hero-line">
                <span className="hero-name">{recipient}.</span>
              </span>
            </h1>
          ) : (
            <h1 className="hero-title">
              <span className="hero-line">
                Merry <em className="hero-em-gold">Christmas</em>
              </span>
              <span className="hero-line">
                <span className="hero-amp">&amp;</span> Happy New Year,
              </span>
              <span className="hero-line">
                <span className="hero-name">{recipient}.</span>
              </span>
            </h1>
          )}

          <p className="hero-lede">
            {isValentine
              ? 'Five rooms. One very sincere heart. A little mystery, plenty of shayari, and — alright, fine — a few genuine feelings. Open the whole dramatic love story.'
              : 'Five rooms. One very sincere wish. A tiny mystery involving stolen cookies, a little shayari, and — alright, fine — a few genuine feelings. Unwrap the whole dramatic mess.'}
          </p>

          <div className="hero-actions">
            <a href="#funny" className="btn btn-gold">
              <Gift />
              Unwrap the chaos
            </a>
            <a href={occasionHref} className="btn btn-ghost">
              {isValentine ? 'Switch to Christmas & New Year' : 'Open Valentine edition'}
              <Heart />
            </a>
            <a href="#wish" className="btn btn-ghost">
              I’m only here for the mush
              <ArrowDown />
            </a>
          </div>

          <nav className="hero-toc" aria-label="The four rooms">
            {(isValentine ? VALENTINE_TOC : HOLIDAY_TOC).map((item) => (
              <a href={`#${item.id}`} className="toc-item" key={item.id}>
                <span className="toc-no">{item.no}</span>
                <span className="toc-label">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="hero-art">
          <div className="hero-sticker" aria-hidden="true">
            <span className="hero-sticker-inner">
              <Star />
              <span>
                {isValentine ? (
                  <>6 rooms<br />1 heart<br /><em>0 excuses</em></>
                ) : (
                  <>5 rooms<br />1 wish<br /><em>0 coal</em></>
                )}
              </span>
              <Star />
            </span>
          </div>

          <div className={`globe-glow ${isValentine ? 'globe-glow-valentine' : ''}`} aria-hidden="true" />
          <div key={shakes} className={`globe-shaker ${shakes > 0 ? 'is-shaking' : ''}`}>
            <SnowGlobe recipient={recipient} occasion={occasion} />
          </div>

          <div className="globe-actions">
            <button type="button" className="globe-btn" onClick={() => setShakes((count) => count + 1)}>
              <Sparkles />
              {shakes === 0 ? 'Shake for luck' : shakes < 3 ? 'One more shake' : 'Okay, that’s plenty of luck'}
            </button>
            <span className="globe-hint" aria-hidden="true">
              go on, give it a wobble
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
