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
    tagline: 'dil ki sabse sachchi baat',
    tone: 'rose',
    pieces: [
      {
        lines: ['Tere saath chalun toh har raah aasaan lage,', 'Teri hansi se meri shaam roshan lage,', 'Tu paas ho toh har pal tyohaar lage.'],
        translation: 'With you beside me, every road feels easier and every evening brighter.',
      },
      {
        lines: ['Chaand se kya maangoon, jab tu mere paas hai,', 'Meri har dua mein bas tera ehsaas hai,', 'Tu muskura de — meri duniya khaas hai.'],
        translation: 'When you are here, every wish already feels answered.',
      },
    ],
  },
  {
    id: 'cute',
    label: 'Sweet',
    tagline: 'chhoti baatein, sachcha pyaar',
    tone: 'cute',
    pieces: [
      {
        lines: ['Teri chhoti-si muskaan mein,', 'Mere din bhar ka sukoon mile,', 'Tu saath rahe toh har mausam,', 'Mujhe apna-sa lage.'],
        translation: 'Your little smile makes every day feel a little more like home.',
      },
      {
        lines: ['Chai ki pyaali, baarish ki shaam,', 'Tera saath aur dheemi-si baat,', 'Itni-si khushi kaafi hai,', 'Yaadgaar banaane ko har mulaaqaat.'],
        translation: 'A cup of tea, a rainy evening, and your company are enough.',
      },
    ],
  },
  {
    id: 'wishing',
    label: 'Love wishes',
    tagline: 'har khushi tumhare naam',
    tone: 'wish',
    pieces: [
      {
        lines: ['Teri subahon mein ujaala rahe,', 'Teri shaamon mein sukoon rahe,', 'Tere har khwaab ko raasta mile,', 'Tere dil mein khushiyon ka noor rahe.'],
        translation: 'May your mornings bring light, your evenings bring peace, and your dreams find their way.',
      },
      {
        lines: ['Teri har raah pe phool khilen,', 'Tere har khwaab ko aasmaan mile,', 'Main har mod pe saath rahoon,', 'Tujhe muskurane ke sau bahaane milen.'],
        translation: 'May your path bloom, your dreams soar, and your days bring you reasons to smile.',
      },
    ],
  },
  {
    id: 'majak',
    label: 'Playful',
    tagline: 'pyaar wali nok-jhonk',
    tone: 'roast',
    pieces: [
      {
        lines: ['Dil churaaya toh shikaayat kya karein,', 'Bas chocolate aadhi chhod dena,', 'Ishq mein itna toh lihaaz karein.'],
        translation: 'You stole my heart; just leave me half the chocolate and we are even.',
      },
      {
        lines: ['Tum “paanch minute” kaho toh ghadi muskuraaye,', 'Main intezaar karoon, dil bahaane banaaye,', 'Tum saamne aao toh waqt thehar jaaye.'],
        translation: 'You say “five minutes,” time smiles; then you arrive and it stands still.',
      },
    ],
  },
]

export default function ShayariSection({ recipient, occasion }) {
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
            {isValentine ? 'Dil ki shayari' : 'Dil department'}
            <span className="kicker-dot">·</span>
            Overly filmy
          </p>
          <h2 id="shayari-title" className="section-title">
            {isValentine ? <>Thodi si <em>shayari</em>, bahut saara pyaar.</> : <>Thodi si <em>shayari</em>, thoda sa drama.</>}
          </h2>
          <p className="section-intro">
            {isValentine
              ? `${recipient} ke liye kuch dil se alfaaz — ishq, dua aur thodi-si shararat ke naam.`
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
                {isValentine ? 'Ek chhoti-si love shayari' : 'Aaj ki shayari'}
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
              <blockquote className="shayari-lines" lang={isValentine ? 'hi-Latn' : undefined}>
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
                {isValentine
                  ? <>{recipient} ke liye, <em>poore pyaar ke saath.</em></>
                  : <>For {recipient}, <em>with love and a little teasing.</em></>}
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
