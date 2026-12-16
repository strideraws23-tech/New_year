import { useState } from 'react'
import { shayariCategories, valentineWishShayari } from '../data'
import { ArrowLeft, ArrowRight, Heart, Moon, Smile, Sparkles, Star } from './Icons'

const MOOD_ICONS = {
  romantic: Heart,
  cute: Star,
  wishing: Moon,
  majak: Smile,
}

export default function ShayariSection({ recipient, occasion }) {
  const [categoryId, setCategoryId] = useState('romantic')
  const [pieceIndex, setPieceIndex] = useState(0)
  const isValentine = occasion === 'valentine'

  const category = shayariCategories.find((item) => item.id === categoryId) ?? shayariCategories[0]
  const getPieces = (item) =>
    isValentine && item.id === 'wishing' ? valentineWishShayari : item.pieces
  const activePieces = getPieces(category)
  const piece = activePieces[pieceIndex]
  const MoodIcon = MOOD_ICONS[category.id] ?? Sparkles

  const chooseCategory = (id) => {
    setCategoryId(id)
    setPieceIndex(0)
  }

  const step = (direction) => {
    setPieceIndex((index) => (index + direction + activePieces.length) % activePieces.length)
  }

  const surprise = () => {
    const options = shayariCategories.filter((item) => item.id !== category.id)
    const nextCategory = options[Math.floor(Math.random() * options.length)]
    setCategoryId(nextCategory.id)
    setPieceIndex(Math.floor(Math.random() * getPieces(nextCategory).length))
  }

  return (
    <section id="shayari" className="shayari section" aria-labelledby="shayari-title">
      <div className="shayari-glow shayari-glow-a" aria-hidden="true" />
      <div className="shayari-glow shayari-glow-b" aria-hidden="true" />
      <span className="shayari-watermark" aria-hidden="true">
        shayari
      </span>
      <div className="shayari-petals" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="shayari-doodle shayari-doodle-a" aria-hidden="true">
        <Heart />
      </span>
      <span className="shayari-doodle shayari-doodle-b" aria-hidden="true">
        <Sparkles />
      </span>

      <div className="container">
        <header className="section-head is-center section-head-light reveal">
          <p className="kicker kicker-rose">
            <span className="kicker-no">{isValentine ? '05' : '04'}</span>
            Dil department
            <span className="kicker-dot">·</span>
            Overly filmy
          </p>
          <h2 id="shayari-title" className="section-title">
            Thodi si <em>shayari</em>, thoda sa drama.
          </h2>
          <p className="section-intro">
            Hindi/Hinglish romance, dil se wishes, and thoda sa majak. Read them in your best filmy
            voice — background music optional, overacting encouraged.
          </p>
        </header>

        <div className="shayari-stage">
          <article className={`shayari-main reveal tone-${category.tone}`}>
            <span className="tape tape-shayari-left" aria-hidden="true" />
            <span className="tape tape-shayari-right" aria-hidden="true" />

            <div className="shayari-main-head">
              <span className="shayari-main-kicker">
                <MoodIcon />
                Aaj ki shayari
              </span>
              <span className="shayari-counter">
                <strong>{String(pieceIndex + 1).padStart(2, '0')}</strong>
                <span>/ {String(activePieces.length).padStart(2, '0')}</span>
              </span>
            </div>

            <div
              className="shayari-body"
              key={`${category.id}-${pieceIndex}`}
              aria-live="polite"
              aria-atomic="true"
            >
              <span className={`shayari-pill tone-${category.tone}`}>{category.label}</span>
              <blockquote className="shayari-lines">
                {piece.lines.map((line, index) => (
                  <span key={`${category.id}-${pieceIndex}-${index}`}>{line}</span>
                ))}
              </blockquote>
              <p className="shayari-translation">
                <span>Matlab</span>
                {piece.translation}
              </p>
            </div>

            <div className="shayari-main-foot">
              <p className="shayari-for">
                For {recipient}, <em>with love &amp; thoda sa majak.</em>
              </p>
              <div className="shayari-nav">
                <button
                  type="button"
                  className="round-btn shayari-round"
                  onClick={() => step(-1)}
                  aria-label="Previous shayari"
                >
                  <ArrowLeft />
                </button>
                <button type="button" className="btn btn-ink shayari-next" onClick={() => step(1)}>
                  Next shayari
                  <ArrowRight />
                </button>
              </div>
            </div>
          </article>

          <aside className="shayari-console reveal" style={{ '--delay': '100ms' }}>
            <div className="shayari-console-head">
              <p className="shayari-console-label">
                <Sparkles />
                Choose your mood
              </p>
              <span className="shayari-filmy">
                Filmy level <strong>100%</strong>
              </span>
            </div>

            <div className="shayari-tabs" role="group" aria-label="Choose a shayari mood">
              {shayariCategories.map((item, index) => {
                const Icon = MOOD_ICONS[item.id] ?? Sparkles
                const isActive = item.id === category.id

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`shayari-tab tone-${item.tone} ${isActive ? 'is-active' : ''}`}
                    onClick={() => chooseCategory(item.id)}
                    aria-pressed={isActive}
                  >
                    <span className="shayari-tab-icon">
                      <Icon />
                    </span>
                    <span className="shayari-tab-copy">
                      <strong>{item.label}</strong>
                      <small>{item.tagline}</small>
                    </span>
                    <span className="shayari-tab-no">0{index + 1}</span>
                  </button>
                )
              })}
            </div>

            <div className="shayari-console-foot">
              <button type="button" className="btn btn-gold shayari-surprise" onClick={surprise}>
                <Sparkles />
                Surprise me
              </button>
              <p className="shayari-warning">
                Warning: extremely filmy.
                <span>Majak only, dil se — promise.</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
