import { useEffect, useRef, useState } from 'react'
import { hauntings } from '../data'
import { ArrowRight, Ghost, Heart, Sparkles, Star } from './Icons'

const VALENTINE_HAUNTINGS = [
  { title: 'The Ghost of Honest Flirting', quote: 'May every “hey” arrive at exactly the right moment and every brave text deserve a smile.', signoff: '— The Ghost of Honest Flirting' },
  { title: 'The Phantom of Perfect Timing', quote: 'May the right person notice you, choose you, and make plans without leaving you on delivered.', signoff: '— The Phantom of Perfect Timing' },
  { title: 'The Spirit of Small Moments', quote: 'May your best memories this year come from ordinary Tuesdays, warm hands, and laughter you cannot stop.', signoff: '— The Spirit of Small Moments' },
  { title: 'Cupid, Behind the Curtain', quote: 'May love find you in the least awkward way possible. Cupid is trying; please be patient.', signoff: '— Cupid (also filing a complaint)' },
]

function GhostArt({ isValentine }) {
  return (
    <svg viewBox="0 0 180 220" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ghostBody" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={isValentine ? '#fff1f4' : '#fbffe9'} />
          <stop offset="55%" stopColor={isValentine ? '#ffd5e2' : '#e8ffd0'} />
          <stop offset="100%" stopColor={isValentine ? '#ff91ac' : '#b9e88f'} />
        </linearGradient>
      </defs>
      <path
        d="M34 116C13 108 2 122 11 135c7 9 19 6 24 0"
        fill="url(#ghostBody)"
        stroke="rgba(23,49,33,0.15)"
        strokeWidth="2"
      />
      <path
        d="M146 112c20-8 32 6 23 19-6 9-18 7-24 1"
        fill="url(#ghostBody)"
        stroke="rgba(23,49,33,0.15)"
        strokeWidth="2"
      />
      <path
        d="M90 14C54 14 32 46 32 88v94c0 16 18 22 30 12l12-12c6-5 12-4 17 4 5-8 13-10 21-2l12 12c12 10 30 4 30-12V88c0-42-24-74-54-74Z"
        fill="url(#ghostBody)"
      />
      <path
        d="M72 24c-20 9-32 31-33 57"
        fill="none"
        stroke="#ffffff"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.65"
      />
      <ellipse cx="72" cy="88" rx="6.5" ry="9" fill="#14241c" />
      <ellipse cx="110" cy="88" rx="6.5" ry="9" fill="#14241c" />
      <circle cx="74" cy="84" r="2.2" fill="#ffffff" />
      <circle cx="112" cy="84" r="2.2" fill="#ffffff" />
      <ellipse cx="54" cy="103" rx="9" ry="4.6" fill="#ff9e8f" opacity="0.7" />
      <ellipse cx="128" cy="103" rx="9" ry="4.6" fill="#ff9e8f" opacity="0.7" />
      <path d="M82 104c5 8 13 8 18 0" fill="none" stroke="#14241c" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M71 120c10 5 29 5 39 0" fill="none" stroke="rgba(32,80,50,.14)" strokeWidth="3" strokeLinecap="round" />
      {isValentine ? (
        <path d="M90 140c-9-7-17-13-17-21 0-7 8-10 17-2 9-8 17-5 17 2 0 8-8 14-17 21Z" fill="#e84a78" />
      ) : (
        <path d="M119 43l2.4 6.2 6.2 2.4-6.2 2.4-2.4 6.2-2.4-6.2-6.2-2.4 6.2-2.4z" fill="#f6c453" opacity="0.9" />
      )}
      <path d="M48 61l1.7 4.5 4.5 1.7-4.5 1.7-1.7 4.5-1.7-4.5-4.5-1.7 4.5-1.7z" fill="#f6c453" opacity="0.7" />
    </svg>
  )
}

function Wreath({ isValentine = false }) {
  if (isValentine) {
    return (
      <svg className="door-wreath" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <path d="M60 98C38 80 18 64 18 43 18 23 41 15 60 34 79 15 102 23 102 43c0 21-20 37-42 55Z" fill="#b91f50" />
        <path d="M60 88C43 74 29 62 29 47c0-13 15-17 31-3 16-14 31-10 31 3 0 15-14 27-31 41Z" fill="#ff91ac" opacity="0.9" />
        <path d="M60 38l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd66b" />
      </svg>
    )
  }
  return (
    <svg className="door-wreath" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="38" fill="none" stroke="#1b513d" strokeWidth="17" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#2e7c59" strokeWidth="11" strokeDasharray="7 5" strokeLinecap="round" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#4a9e72" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" opacity="0.8" />
      <g fill="#e8574f">
        <circle cx="45" cy="28" r="4.2" />
        <circle cx="77" cy="33" r="3.6" />
        <circle cx="96" cy="56" r="3.8" />
        <circle cx="31" cy="49" r="3.4" />
        <circle cx="40" cy="88" r="4" />
        <circle cx="82" cy="88" r="3.5" />
      </g>
      <g fill="#f6c453">
        <circle cx="67" cy="24" r="2.2" />
        <circle cx="24" cy="68" r="2" />
        <circle cx="98" cy="72" r="2.2" />
        <circle cx="54" cy="94" r="2" />
      </g>
      <g transform="translate(60 96)">
        <path d="M-20 2c-10-8-24-2-20 8 3 8 14 8 20 2 6 6 17 6 20-2 4-10-10-16-20-8Z" fill="#c6313a" />
        <circle cx="0" cy="5" r="6" fill="#e8574f" />
        <circle cx="-2" cy="3" r="1.8" fill="#ffb3aa" />
        <path d="M-8 14 0 20l-2-8M8 14 0 20l2-8" fill="#a52631" />
      </g>
    </svg>
  )
}

function Cobweb({ className = '' }) {
  return (
    <svg className={`cobweb ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 0 200 200M0 0 174 108M0 0 112 174M0 0 62 200M0 0 200 62" />
        <path d="M42 0Q38 31 0 42M84 0Q77 63 0 84M126 0Q114 94 0 126M168 0Q151 125 0 168" />
      </g>
    </svg>
  )
}

export default function SpookySection({ recipient, occasion }) {
  const isValentine = occasion === 'valentine'
  const [open, setOpen] = useState(false)
  const [knocking, setKnocking] = useState(false)
  const [index, setIndex] = useState(0)
  const [spiritKey, setSpiritKey] = useState(0)
  const timer = useRef(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const knock = () => {
    if (knocking) return

    if (open) {
      setIndex((current) => (current + 1) % activeHauntings.length)
      setSpiritKey((key) => key + 1)
      return
    }

    setKnocking(true)
    timer.current = window.setTimeout(() => {
      setKnocking(false)
      setOpen(true)
      setIndex(0)
      setSpiritKey((key) => key + 1)
    }, 1050)
  }

  const activeHauntings = isValentine ? VALENTINE_HAUNTINGS : hauntings
  const haunting = activeHauntings[index]

  return (
    <section id="spooky" className="spooky section">
      <span className="fog fog-a" aria-hidden="true" />
      <span className="fog fog-b" aria-hidden="true" />
      {!isValentine && <Cobweb className="cobweb-a" />}
      {!isValentine && <Cobweb className="cobweb-b" />}

      {!isValentine && (
        <>
          <span className="ghost-eyes eyes-a" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="ghost-eyes eyes-b" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="ghost-eyes eyes-c" aria-hidden="true">
            <i />
            <i />
          </span>
        </>
      )}

      <div className="container">
        <header className="section-head is-center section-head-light reveal">
          <p className={`kicker ${isValentine ? 'kicker-rose' : 'kicker-lime'}`}>
            <span className="kicker-no">{isValentine ? '04' : '03'}</span>
            {isValentine ? 'The love note vault' : 'Spooky department'}
            <span className="kicker-dot">·</span>
            Cozy-creepy
          </p>
          <h2 className="section-title">
            {isValentine ? <>A little magic is <em>behind this door.</em></> : <>Okay, now it gets a little <em>spooky.</em></>}
          </h2>
          <p className="section-intro">
            {isValentine
              ? `A secret note for ${recipient} is waiting behind door 14. Knock to meet its slightly shy messenger and find out what they want to say.`
              : `Nothing too terrifying — just enough festive dread to make your cocoa taste like courage. Knock on door 13 and the resident ghost will hand ${recipient} a haunting.`}
          </p>
          <p className="spooky-disclaimer">
            <Heart />
            {isValentine ? 'Sweet, not sappy. Mostly.' : 'Spooky, not traumatising. Probably.'}
          </p>
        </header>

        <div className="spooky-grid">
          <div className="door-column reveal">
            <span className="candle candle-left" aria-hidden="true">
              <span className="candle-flame" />
            </span>
            <span className="candle candle-right" aria-hidden="true">
              <span className="candle-flame" />
            </span>

            <div className={`door-scene ${open ? 'is-open' : ''} ${knocking ? 'is-knocking' : ''}`}>
              <div className="doorway">
                <span className="doorway-glow" aria-hidden="true" />
                {open && (
                  <span className="ghost-wrap" key={`${spiritKey}-${index}`}>
                    <GhostArt isValentine={isValentine} />
                  </span>
                )}
              </div>

              <div className="door-leaf">
                <Wreath isValentine={isValentine} />
                <span className="door-panel door-panel-top" aria-hidden="true" />
                <span className="door-panel door-panel-left" aria-hidden="true" />
                <span className="door-panel door-panel-right" aria-hidden="true" />
                <span className="door-number">{isValentine ? '14' : '13'}</span>
                <span className="door-knocker" aria-hidden="true" />
                <span className="door-knob" aria-hidden="true" />
                <span className="door-mail-slot" aria-hidden="true" />
                <span className="door-sign" aria-hidden="true">
                  {isValentine ? 'love lives here' : 'do not enter'}
                  <em>{isValentine ? 'knock for a little note' : 'unless you brought snacks'}</em>
                </span>
              </div>
            </div>

            <div className="doormat" aria-hidden="true">
              {isValentine ? 'come closer' : 'go away'} <span>·</span>{' '}
              {isValentine ? 'there is a note for you' : 'just kidding, come in'}
            </div>

            <button
              type="button"
              className={`btn btn-lime knock-btn ${knocking ? 'is-knocking' : ''}`}
              onClick={knock}
              disabled={knocking}
            >
              {knocking ? (
                <>
                  <span className="knock-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  Listening at the door…
                </>
              ) : open ? (
                <>
                  <Ghost />
                  {isValentine ? 'Open another love note' : 'Knock for another haunting'}
                </>
              ) : (
                <>
                  <Ghost />
                  {isValentine ? 'Knock for your love note' : 'Knock three times'}
                </>
              )}
            </button>
            <p className="door-hint">The ghost respects your boundaries. Mostly.</p>
          </div>

          <aside className="haunt-panel reveal" style={{ '--delay': '120ms' }}>
            <div className="haunt-top">
              <span className="haunt-label">{isValentine ? 'The Valentine ghost’s lovebook' : 'The Christmas ghost’s guestbook'}</span>
              <span className="spook-level" aria-label={isValentine ? 'Surprise level: 2 out of 5' : 'Spook level: 2 out of 5, cozy-creepy'}>
                <span className="spook-dots" aria-hidden="true">
                  <i className="is-on" />
                  <i className="is-on" />
                  <i />
                  <i />
                  <i />
                </span>
                {isValentine ? '2/5 lovely surprises' : '2/5 cozy-creepy'}
              </span>
            </div>

            <div className={`haunt-quote ${open ? 'is-open' : 'is-closed'}`} key={`${spiritKey}-${index}-${open}`} aria-live="polite">
              {open ? (
                <>
                  <p className="haunt-no">
                    {isValentine ? 'Love note' : 'Haunting'} Nº {String(index + 1).padStart(2, '0')} / {String(activeHauntings.length).padStart(2, '0')}
                  </p>
                  <h3 className="haunt-title">{haunting.title}</h3>
                  <blockquote>“{haunting.quote}”</blockquote>
                  <p className="haunt-sign">{haunting.signoff}</p>
                </>
              ) : (
                <div className="haunt-empty">
                  <span className="haunt-lock">
                    <Ghost />
                  </span>
                  <h3>{isValentine ? 'A note is waiting inside.' : 'No one’s home. Probably.'}</h3>
                  <p>
                    {isValentine
                      ? `Someone left a little note here for ${recipient}. Knock and see what your secret admirer has to say.`
                      : `The door is shut, the ghost is shy, and the hallway is suspiciously quiet. Knock three times and he’ll share a haunting with ${recipient}. A friendly one, we promise. Mostly.`}
                  </p>
                </div>
              )}
            </div>

            <div className="haunt-foot">
              <p className="haunt-whisper">
                {isValentine
                  ? '“Somewhere between the first hello and the last goodbye, you became my favourite person.”'
                  : '“Last night I heard footsteps upstairs. I live in a bungalow. It was the ghost, looking for the tape.”'}
              </p>
              <div className="haunt-foot-row">
                <span className="haunt-stamp">
                  <Star />
                  {isValentine ? 'Approved by Cupid' : 'Approved by ghosts'}
                </span>
                {open && (
                  <button type="button" className="text-btn" onClick={knock}>
                    {isValentine ? 'Open another note' : 'Summon another'}
                    <ArrowRight />
                  </button>
                )}
              </div>
            </div>

            <span className="haunt-sparkle haunt-sparkle-a" aria-hidden="true">
              <Sparkles />
            </span>
            <span className="haunt-sparkle haunt-sparkle-b" aria-hidden="true">
              <Star />
            </span>
          </aside>
        </div>
      </div>
    </section>
  )
}
