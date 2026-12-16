import { useState } from 'react'
import { shayariCategories } from '../data'
import { ArrowLeft, ArrowRight, Heart, Moon, Smile, Sparkles, Star } from './Icons'

const MOOD_ICONS = {
  romantic: Heart,
  cute: Star,
  wishing: Moon,
  majak: Smile,
}

const VALENTINE_CATEGORIES = [
  {
    id: 'romantic',
    label: 'Romantic',
    tagline: 'for the one you choose',
    tone: 'rose',
    pieces: [
      {
        lines: ['If every road led back to you,', 'I would still take the long way —', 'just to have more time beside you.'],
        translation: 'Some journeys are worth taking slowly.',
      },
      {
        lines: ['The stars can keep the whole wide sky,', 'I found my favourite light', 'the moment you looked my way.'],
        translation: 'My favourite kind of stargazing.',
      },
    ],
  },
  {
    id: 'cute',
    label: 'Sweet',
    tagline: 'soft, simple, and true',
    tone: 'cute',
    pieces: [
      {
        lines: ['You make the little things feel lovely —', 'a shared cup, a silly joke,', 'a Tuesday spent together.'],
        translation: 'Love lives in the everyday.',
      },
      {
        lines: ['My favourite place is not a place,', 'it is the quiet little moment', 'when your hand finds mine.'],
        translation: 'Home can be a person.',
      },
    ],
  },
  {
    id: 'wishing',
    label: 'Love wishes',
    tagline: 'all the good things for you',
    tone: 'wish',
    pieces: [
      {
        lines: ['May joy find you in the morning,', 'may peace sit beside you at night,', 'and may love meet you everywhere.'],
        translation: 'A wish for every hour of your day.',
      },
      {
        lines: ['May every dream you keep close', 'find its way into the light —', 'I will be cheering you on.'],
        translation: 'Your dreams deserve a whole-hearted cheer.',
      },
    ],
  },
  {
    id: 'majak',
    label: 'Playful',
    tagline: 'teasing, with affection',
    tone: 'roast',
    pieces: [
      {
        lines: ['You stole my heart,', 'then stole my fries —', 'I suppose we are even.'],
        translation: 'The fries were a serious sacrifice.',
      },
      {
        lines: ['You are my favourite notification,', 'my best plan,', 'and the reason my phone is always charged.'],
        translation: 'Romance, with excellent battery life.',
      },
    ],
  },
]

export default function ShayariSection({ occasion }) {
  const [categoryId, setCategoryId] = useState('romantic')
  const [pieceIndex, setPieceIndex] = useState(0)
  const isValentine = occasion === 'valentine'
  const categories = isValentine ? VALENTINE_CATEGORIES : shayariCategories

  const category = categories.find((item) => item.id === categoryId) ?? categories[0]
  const activePieces = category.pieces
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
    const options = categories.filter((item) => item.id !== category.id)
    const nextCategory = options[Math.floor(Math.random() * options.length)]
    setCategoryId(nextCategory.id)
    setPieceIndex(Math.floor(Math.random() * nextCategory.pieces.length))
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
            {isValentine ? 'Love poems' : 'Dil department'}
            <span className="kicker-dot">·</span>
            Overly filmy
          </p>
          <h2 id="shayari-title" className="section-title">
            {isValentine ? <>A little <em>poetry</em>, a lot of heart.</> : <>Thodi si <em>shayari</em>, thoda sa drama.</>}
          </h2>
          <p className="section-intro">
            {isValentine
              ? 'A few words for the person who makes ordinary moments feel like a love story.'
              : 'Hindi/Hinglish romance, dil se wishes, and thoda sa majak. Read them in your best filmy voice — background music optional, overacting encouraged.'}
          </p>
        </header>

        <div className="shayari-stage">
          <article className={`shayari-main reveal tone-${category.tone}`}>
            <span className="tape tape-shayari-left" aria-hidden="true" />
            <span className="tape tape-shayari-right" aria-hidden="true" />

            <div className="shayari-main-head">
              <span className="shayari-main-kicker">
                <MoodIcon />
                {isValentine ? 'A little love poem' : 'Aaj ki shayari'}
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
                <span>{isValentine ? 'The feeling' : 'Matlab'}</span>
                {piece.translation}
              </p>
            </div>

            <div className="shayari-main-foot">
              <p className="shayari-for">
                Just for you, <em>{isValentine ? 'with all my love.' : 'with love and a little teasing.'}</em>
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
                {isValentine ? 'Choose a feeling' : 'Choose your mood'}
              </p>
              <span className="shayari-filmy">
                Filmy level <strong>100%</strong>
              </span>
            </div>

            <div className="shayari-tabs" role="group" aria-label="Choose a shayari mood">
              {categories.map((item, index) => {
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
                {isValentine ? 'Warning: extremely romantic.' : 'Warning: extremely filmy.'}
                <span>Playful teasing, always with love.</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
