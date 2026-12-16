import { useState } from 'react'
import {
  clues,
  culpritId,
  mysteryWish,
  solvedExplanation,
  suspects,
  wrongAccusations,
} from '../data'
import { Check, Close, Folder, Heart, Search, Sparkles } from './Icons'
import Snow from './Snow'
import { CookiePlate, ElfArt, GingerArt, ReindeerArt } from './SuspectArt'

const ART = {
  reindeer: ReindeerArt,
  elf: ElfArt,
  ginger: GingerArt,
}

export default function MysterySection({ recipient, occasion, onCelebrate }) {
  const isValentine = occasion === 'valentine'
  const activeClues = isValentine
    ? [
        { no: '01', tag: 'The scene', title: 'Sweet nothing.', text: 'The envelope is open. A dried rose petal rests inside, with no signature and exactly one heart-shaped clue.', tone: 'gold' },
        { no: '02', tag: 'The footage', title: 'A tiny tiptoe.', text: 'The café camera caught a ribbon tied around the table at 8:03 PM. One suspect had pink thread on their sleeve.', tone: 'rose' },
        { no: '03', tag: 'The twist', title: 'Red herring, extra sweet.', text: 'The petal isn’t evidence — it was stolen from the first bouquet. The ribbon is the real giveaway.', tone: 'mint' },
      ]
    : clues
  const activeSuspects = isValentine
    ? suspects.map((suspect) => ({
        ...suspect,
        name: suspect.id === 'dasher' ? 'Rose' : suspect.id === 'pip' ? 'Cupid' : 'Poet',
        role:
          suspect.id === 'dasher'
            ? 'Florist · Keeper of the roses'
            : suspect.id === 'pip'
              ? 'Matchmaker · Cupid in disguise'
              : 'Poet · Collector of love notes',
        alibi:
          suspect.id === 'dasher'
            ? '“I was arranging roses all evening. I take my work very seriously.”'
            : suspect.id === 'pip'
              ? '“I was nowhere near the café. I have absolutely no idea about that note.”'
              : '“I was writing poetry. The candlelight was purely for atmosphere.”',
        tell:
          suspect.id === 'dasher'
            ? 'Carries ribbon, but insists it must match the bouquet.'
            : suspect.id === 'pip'
              ? 'Pink thread on both sleeves. Love notes in every pocket.'
              : 'Has roses, but no ribbon to tie them with.',
        icon: suspect.id === 'dasher' ? '🌹' : suspect.id === 'pip' ? '💘' : '✍️',
      }))
    : suspects
  const [accused, setAccused] = useState(null)
  const [wrongPicks, setWrongPicks] = useState([])
  const [solved, setSolved] = useState(false)

  const handleAccuse = (id) => {
    if (solved) return

    setAccused(id)

    if (id === culpritId) {
      setSolved(true)
      onCelebrate()
      return
    }

    setWrongPicks((picks) => (picks.includes(id) ? picks : [...picks, id]))
  }

  const verdictState = solved ? 'is-solved' : accused ? 'is-wrong' : 'is-idle'

  return (
    <section id="mystery" className="mystery section">
      {!isValentine && <Snow count={20} seed={27} dim />}
      <div className="mystery-orb mystery-orb-a" aria-hidden="true" />
      <div className="mystery-orb mystery-orb-b" aria-hidden="true" />
      <span className="mystery-star mystery-star-a" aria-hidden="true">
        <Sparkles />
      </span>
      <span className="mystery-star mystery-star-b" aria-hidden="true">
        <Sparkles />
      </span>

      <div className="container">
        <header className="section-head is-center section-head-light reveal">
          <p className={`kicker ${isValentine ? 'kicker-rose' : 'kicker-lilac'}`}>
            <span className="kicker-no">{isValentine ? '03' : '02'}</span>
            {isValentine ? 'The secret admirer case' : 'Mystery department'}
            <span className="kicker-dot">·</span>
            Slightly suspicious
          </p>
          <h2 className="section-title">
            {isValentine ? <>Who sent this <em>love note?</em></> : <>A mystery is <em>afoot.</em></>}
          </h2>
          <p className="section-intro">
            {isValentine
              ? 'Someone sent an unsigned Valentine. The clues are sweet, the suspects are suspicious, and you are the detective now.'
              : 'Someone stole Santa’s cookies. The clues are weird. The suspects are weirder. You’re the detective now — try not to let the power go to your head.'}
          </p>
        </header>

        <div className="case-bar reveal">
          <span className="case-file">
            <Folder />
            {isValentine ? 'Case file Nº 0214' : 'Case file Nº 1225'}
          </span>
          <span className={`case-status ${solved ? 'is-solved' : ''}`}>
            <span className="status-dot" />
            {solved ? 'Solved — nice work, detective' : 'Unsolved — your move, detective'}
          </span>
          <span className="case-detective">
            Lead detective: <strong>{recipient}</strong>
          </span>
        </div>

        <div className="mystery-board">
          <article className="case-brief reveal">
            <div className="brief-head">
              <div>
                <p className="card-kicker">Exhibit A</p>
                <h3>{isValentine ? 'The scene of the secret.' : 'The scene of the crumb.'}</h3>
              </div>
              {isValentine ? <Heart className="valentine-case-heart" /> : <CookiePlate />}
            </div>

            <p className="brief-copy">
              {isValentine
                ? 'Valentine evening. One unsigned note. One missing ribbon. Three suspects swear they were nowhere near the table — and one of them is lying.'
                : 'Midnight, Christmas Eve. Santa’s plate: empty. Crumbs: everywhere. Three suspects swear they were nowhere near the kitchen — and one of them is lying through their teeth.'}
            </p>

            <div className="clue-list">
              {activeClues.map((clue) => (
                <article className={`clue clue-${clue.tone}`} key={clue.no}>
                  <span className="clue-pin" aria-hidden="true" />
                  <div className="clue-top">
                    <span className="clue-no">Clue {clue.no}</span>
                    <span className="clue-tag">{clue.tag}</span>
                  </div>
                  <h4>{clue.title}</h4>
                  <p>{clue.text}</p>
                </article>
              ))}
            </div>

            <p className="brief-whisper">{isValentine ? 'Take your time. The admirer isn’t going anywhere.' : 'Take your time. The cookies aren’t getting any less eaten.'}</p>
          </article>

          <div className="suspects-col">
            <div className="suspects-head reveal">
              <h3>{isValentine ? 'Pick the secret admirer' : 'Pick the cookie thief'}</h3>
              <span className="hint">{isValentine ? 'No pressure. It’s only romance.' : 'No pressure. It’s only Christmas.'}</span>
            </div>

            <div className="suspect-grid">
              {activeSuspects.map((suspect, index) => {
                const Art = ART[suspect.art]
                const wasWrong = wrongPicks.includes(suspect.id)
                const isCaught = solved && suspect.id === culpritId
                const isDimmed = solved && !isCaught

                return (
                  <button
                    key={suspect.id}
                    type="button"
                    className={`suspect reveal ${wasWrong ? 'is-wrong' : ''} ${isCaught ? 'is-caught' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                    style={{ '--delay': `${index * 90}ms` }}
                    onClick={() => handleAccuse(suspect.id)}
                    disabled={solved || wasWrong}
                    aria-label={
                      wasWrong
                        ? `${suspect.name}, already cleared`
                        : isCaught
                          ? `${suspect.name}, the culprit`
                          : `Accuse ${suspect.name}, ${suspect.role}`
                    }
                  >
                    <span className="suspect-tag">Suspect {suspect.no}</span>
                    <span className="suspect-art">
                      {isValentine ? (
                        <span className="valentine-suspect-art" aria-hidden="true">
                          {suspect.icon}
                        </span>
                      ) : (
                        <Art />
                      )}
                    </span>
                    <span className="suspect-name">{suspect.name}</span>
                    <span className="suspect-role">{suspect.role}</span>
                    <span className="suspect-alibi">{suspect.alibi}</span>
                    <span className="suspect-tell">
                      <strong>Tell:</strong> {suspect.tell}
                    </span>

                    {wasWrong && (
                      <span className="suspect-stamp stamp-wrong">
                        <Close />
                        {isValentine ? 'Not the sender' : 'Not them'}
                      </span>
                    )}
                    {isCaught && (
                      <span className="suspect-stamp stamp-right">
                        <Check />
                        {isValentine ? 'Unmasked!' : 'Booked!'}
                      </span>
                    )}
                    {!solved && !wasWrong && <span className="suspect-cta">Accuse {suspect.name} →</span>}
                  </button>
                )
              })}
            </div>

            <div className={`verdict reveal ${verdictState}`} role="status" aria-live="polite">
              {solved ? (
                <div className="verdict-solved">
                  <span className="verdict-stamp">
                    <Check />
                    Case closed
                  </span>
                  <h4>{isValentine ? 'Cupid did it. Obviously.' : 'Pip did it. Obviously.'}</h4>
                  <p>{isValentine ? 'The pink thread, the folded note, and the perfectly timed “accidental” delivery gave Cupid away.' : solvedExplanation}</p>
                  <div className="verdict-wish">
                    <span>Your mysterious wish</span>
                    <blockquote>“{isValentine ? 'May someone choose you loudly, look for you in every room, and make ordinary moments feel like a date.' : mysteryWish}”</blockquote>
                  </div>
                </div>
              ) : accused ? (
                <div className="verdict-wrong">
                  <span className="verdict-kicker">Not quite, detective</span>
                  <h4>One suspect cleared.</h4>
                  <p>{isValentine
                    ? accused === 'dasher'
                      ? 'Not Rose. The ribbon proves the sender knew exactly where the note would be left.'
                      : 'Not Poet. Nice dramatic candle, but the clue is the pink thread in Cupid’s pocket.'
                    : wrongAccusations[accused]}</p>
                  <span className="verdict-hint">Re-read the clues and try another suspect.</span>
                </div>
              ) : (
                <div className="verdict-idle">
                  <span className="verdict-icon">
                    <Search />
                  </span>
                  <div>
                    <h4>Your call, detective.</h4>
                    <p>
                      {isValentine
                        ? 'Read the clues, pick a suspect. The fate of this Valentine mystery rests on your instincts.'
                        : 'Read the clues, pick a suspect. The fate of Christmas justice rests on your shoulders. And on your snack instincts.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
