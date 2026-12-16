import { useState } from 'react'
import { ArrowRight, Heart, Refresh, Sparkles, Star } from './Icons'

const DATE_IDEAS = [
  {
    title: 'One-hour phone-down date',
    copy: 'Pick a snack, make a tiny playlist, and talk about the one story you never get tired of telling.',
  },
  {
    title: 'Cook the first-date meal',
    copy: 'Choose something easy, wear ridiculous aprons, and judge only the final presentation.',
  },
  {
    title: 'Golden-hour photo walk',
    copy: 'Take turns capturing ten ordinary things that make you think of each other.',
  },
  {
    title: 'The tiny adventure',
    copy: 'Go somewhere neither of you has visited within five kilometres. Let the map choose.',
  },
  {
    title: 'Build a shared dream list',
    copy: 'Write three places, three silly goals, and one promise you both want to keep.',
  },
]

const LOVE_NOTES = [
  'I feel safe telling you the unfinished version of every story.',
  'I notice the little ways you care, even when nobody else sees them.',
  'You make ordinary plans feel worth remembering.',
  'I would still choose you in the quiet, unphotogenic moments.',
]

export default function ValentineSection({ recipient, sender, onCelebrate }) {
  const [dateIndex, setDateIndex] = useState(0)
  const [noteIndex, setNoteIndex] = useState(0)
  const [sealed, setSealed] = useState(false)
  const date = DATE_IDEAS[dateIndex]

  const drawDate = () => {
    setDateIndex((index) => (index + 1 + Math.floor(Math.random() * (DATE_IDEAS.length - 1))) % DATE_IDEAS.length)
  }

  const nextNote = () => {
    setNoteIndex((index) => (index + 1) % LOVE_NOTES.length)
    setSealed(false)
  }

  const sealPromise = () => {
    setSealed(true)
    onCelebrate?.()
  }

  return (
    <section id="valentine" className="valentine section">
      <div className="valentine-glow valentine-glow-a" aria-hidden="true" />
      <div className="valentine-glow valentine-glow-b" aria-hidden="true" />

      <div className="container">
        <header className="section-head is-center reveal">
          <p className="kicker kicker-red">
            <span className="kicker-no">01</span>
            Love desk
            <span className="kicker-dot">·</span>
            No clichés required
          </p>
          <h2 className="section-title">
            More than flowers. <em>Make it yours.</em>
          </h2>
          <p className="section-intro">
            Plan a real moment, leave an honest note, and give {recipient} something that feels personal
            instead of perfectly packaged.
          </p>
        </header>

        <div className="valentine-grid">
          <article className="date-card reveal">
            <div className="date-card-head">
              <p className="card-kicker">Date roulette</p>
              <span className="date-count">
                Idea {String(dateIndex + 1).padStart(2, '0')} / {String(DATE_IDEAS.length).padStart(2, '0')}
              </span>
            </div>
            <div className="date-ticket" key={dateIndex} aria-live="polite">
              <span className="date-ticket-icon"><Heart /></span>
              <h3>{date.title}</h3>
              <p>{date.copy}</p>
            </div>
            <button type="button" className="btn btn-ink date-button" onClick={drawDate}>
              <Refresh />
              Draw another date
            </button>
          </article>

          <article className="love-note-card reveal" style={{ '--delay': '100ms' }}>
            <span className="tape tape-love-left" aria-hidden="true" />
            <span className="tape tape-love-right" aria-hidden="true" />
            <div className="love-note-head">
              <p className="card-kicker card-kicker-dark">Open when you need it</p>
              <span className="love-note-stars" aria-hidden="true"><Star /><Sparkles /></span>
            </div>
            <div className="love-note" key={noteIndex} aria-live="polite">
              <p>Dear {recipient},</p>
              <blockquote>“{LOVE_NOTES[noteIndex]}”</blockquote>
            </div>
            <div className="love-note-actions">
              <button type="button" className="btn btn-ghost" onClick={nextNote}>
                Another note
                <ArrowRight />
              </button>
              <button type="button" className="btn btn-gold" onClick={sealPromise}>
                <Heart />
                {sealed ? 'Promise sealed' : 'Seal a tiny promise'}
              </button>
            </div>
            {sealed && (
              <p className="promise-note" role="status">
                Sealed for {recipient} — signed with a little extra courage by {sender}.
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}
