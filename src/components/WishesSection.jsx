import { useState } from 'react'
import { wishes, valentineWishes } from '../data'
import { ArrowLeft, ArrowRight, Heart, Sparkles, Star } from './Icons'
import BestieBond from './BestieBond'
import NameWish from './NameWish'
import Snow from './Snow'

export default function WishesSection({ occasion, onCelebrate }) {
  const [quoteIndex, setQuoteIndex] = useState(0)
  const [wishesMade, setWishesMade] = useState(0)
  const isValentine = occasion === 'valentine'
  const quoteWishes = isValentine ? valentineWishes : wishes

  const goPrev = () => {
    setQuoteIndex((index) => (index - 1 + quoteWishes.length) % quoteWishes.length)
  }

  const goNext = () => {
    setQuoteIndex((index) => (index + 1) % quoteWishes.length)
  }

  const drawRandom = () => {
    let next = Math.floor(Math.random() * quoteWishes.length)
    if (next === quoteIndex) next = (next + 1) % quoteWishes.length
    setQuoteIndex(next)
  }

  const makeWish = () => {
    setWishesMade((count) => count + 1)
    onCelebrate()
  }

  return (
    <section id="wish" className="wishes section">
      {!isValentine && <Snow count={18} seed={41} dim />}
      <span className="wishes-glow wishes-glow-a" aria-hidden="true" />
      <span className="wishes-glow wishes-glow-b" aria-hidden="true" />

      <div className="container">
        <header className="section-head is-center section-head-light reveal">
          <p className="kicker kicker-gold">
            <span className="kicker-no">{isValentine ? '06' : '05'}</span>
            Feelings department
            <span className="kicker-dot">·</span>
            Legally required mush
          </p>
          <h2 className="section-title">
            {isValentine ? <>And now… the <em>love letter.</em></> : <>And now… the <em>mushy part.</em></>}
          </h2>
          <p className="section-intro">
            {isValentine
              ? 'Write a wish for your favourite person, read a little letter, and make one promise worth keeping.'
              : 'I warned you there’d be feelings. Start by typing a name and I’ll write them a wish, stay for the letter I’m not even slightly sorry about, and end with a certificate proving you’re stuck with me.'}
          </p>
        </header>

        <NameWish onCelebrate={onCelebrate} occasion={occasion} />

        <div className="oracle reveal">
          <span className="tape tape-oracle-left" aria-hidden="true" />
          <span className="tape tape-oracle-right" aria-hidden="true" />
          <div className="oracle-head">
            <span className="oracle-label">
              <Star />
              {isValentine ? 'Little love notes' : 'From the wish jar'}
            </span>
            <span className="oracle-count">
              <strong>{String(quoteIndex + 1).padStart(2, '0')}</strong> /{' '}
              {String(quoteWishes.length).padStart(2, '0')}
            </span>
          </div>

          <div className="oracle-body" key={`quote-${quoteIndex}`} aria-live="polite">
            <span className="oracle-mark" aria-hidden="true">
              “
            </span>
            <blockquote>{quoteWishes[quoteIndex].text.replace(/\{name\}/g, 'my love')}</blockquote>
            <p className="oracle-tag">— {quoteWishes[quoteIndex].tag}</p>
          </div>

          <div className="oracle-foot">
            <div className="oracle-dots" aria-label="Choose a wish">
              {quoteWishes.map((wish, index) => (
                <button
                  key={wish.tag}
                  type="button"
                  className={`oracle-dot ${index === quoteIndex ? 'is-active' : ''}`}
                  onClick={() => setQuoteIndex(index)}
                  aria-label={`Show wish ${index + 1} of ${quoteWishes.length}`}
                  aria-current={index === quoteIndex ? 'true' : undefined}
                />
              ))}
            </div>

            <div className="oracle-nav">
              <button type="button" className="round-btn" onClick={goPrev} aria-label="Previous wish">
                <ArrowLeft />
              </button>
              <button type="button" className="btn btn-ink" onClick={drawRandom}>
                <Sparkles />
                Draw another
              </button>
              <button type="button" className="round-btn" onClick={goNext} aria-label="Next wish">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="wishes-grid">
          <article className="letter reveal" style={{ '--delay': '80ms' }}>
            <span className="tape tape-letter-left" aria-hidden="true" />
            <span className="tape tape-letter-right" aria-hidden="true" />
            <p className="letter-dateline">
              {isValentine ? 'Somewhere close · Valentine’s Day' : 'Somewhere cozy · Christmas & New Year'}
            </p>
            <h3 className="letter-hello">To someone special,</h3>

            <div className="letter-body">
              {isValentine ? (
                <>
                  <p>
                    Today doesn’t need grand gestures to be meaningful. It only needs the truth —
                    I’m grateful for you, and I don’t say it nearly enough.
                  </p>
                  <p>
                    My wish is for more easy laughter, honest conversations, small adventures, and
                    ordinary Tuesdays that feel special simply because we spent them together.
                  </p>
                  <p>
                    Whether the world is loud or quiet, I hope you remember there is someone in your
                    corner who notices you, chooses you, and will always save you the last piece.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Another year is almost in the books. Somehow you made it look easy, even when it
                    really, really wasn’t. I’m proud of you — and I’m not just saying that because it’s
                    Christmas.
                  </p>
                  <p>
                    So here’s my wish: may your Christmas be warm and loud and full of second helpings.
                    May your New Year bring the kind of luck that looks suspiciously like hard work, and
                    the kind of joy that doesn’t need a reason.
                  </p>
                  <p>
                    And whenever the year gets heavy, I hope you remember you’ve got me — in your corner,
                    on your team, and always down for a snack.
                  </p>
                </>
              )}
            </div>

            <div className="letter-sign">
              <div>
                <p className="letter-signoff">All my love (and most of my fries),</p>
                <p className="letter-name">{isValentine ? 'Always yours' : 'With warm wishes'}</p>
              </div>
              <span className="wax-seal" aria-hidden="true">
                <Heart />
              </span>
            </div>
          </article>

          <aside className="wish-card reveal" style={{ '--delay': '170ms' }}>
            <div className="wish-starfield" aria-hidden="true">
              {Array.from({ length: 14 }, (_, index) => (
                <i key={index} />
              ))}
            </div>

            <p className="wish-kicker">
              <Sparkles />
              Your turn
            </p>
            <h3 className="wish-title">
              {isValentine ? <>Make a wish for <em>someone special.</em></> : <>Make a wish for <em>the year ahead.</em></>}
            </h3>
            <p className="wish-copy">
              {isValentine
                ? 'Wish for the little things: more laughter, more slow mornings, and a thousand ordinary moments together.'
                : 'Not the polite one. The big, greedy, slightly ridiculous one. The universe is listening — and I’ll personally make sure it takes notes.'}
            </p>

            <button type="button" className="btn btn-gold wish-btn" onClick={makeWish}>
              <Sparkles />
              {wishesMade === 0 ? 'Make my wish' : 'Make another wish'}
            </button>

            {wishesMade > 0 && (
              <p className="wish-confirm" key={wishesMade} role="status">
                {isValentine
                  ? `Wish noted${wishesMade > 1 ? ' again' : ''}. May it bring you closer to the love you deserve.`
                  : `Wish received${wishesMade > 1 ? ' (again)' : ''}. The universe has been notified and will respond within 3–5 business days (or one Christmas miracle).`}
              </p>
            )}

            <div className="coupons">
              <p className="coupons-label">Also redeemable forever:</p>
              <ul>
                <li>
                  <span>01</span>
                  One unlimited bear hug
                </li>
                <li>
                  <span>02</span>
                  One emergency snack delivery
                </li>
                <li>
                  <span>03</span>
                  One “you were right” (never expires)
                </li>
              </ul>
            </div>

            <span className="wish-corner" aria-hidden="true">
              <Star />
            </span>
          </aside>
        </div>

        <BestieBond occasion={occasion} onCelebrate={onCelebrate} />
      </div>
    </section>
  )
}
