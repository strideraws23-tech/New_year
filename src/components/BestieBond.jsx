import { useState } from 'react'
import { bestieClauses } from '../data'
import { Check, Heart } from './Icons'

export default function BestieBond({ occasion, onCelebrate }) {
  const isValentine = occasion === 'valentine'
  const [sealed, setSealed] = useState(false)
  const clauses = isValentine
    ? [
        'I will keep choosing you, in the exciting moments and the ordinary ones.',
        'I will listen with care, speak honestly, and make room for your dreams.',
        'We will keep laughing, learning, and finding small adventures together.',
        'When life gets heavy, you will not have to carry it alone.',
      ]
    : bestieClauses.map((clause) => clause.text)

  const seal = () => {
    if (sealed) return
    setSealed(true)
    onCelebrate?.()
  }

  return (
    <article className="bond reveal">
      <div className="bond-inner">
        <header className="bond-head">
          <p className="bond-kicker">
            <Heart />
            {isValentine ? 'The love clause' : 'The bestie clause'}
          </p>
          <p className="bond-serial">
            {isValentine ? 'Promise No. 0214 · From the heart' : 'Certificate No. 001 · Non-transferable'}
          </p>
        </header>

        <h3 className="bond-title">
          {isValentine
            ? <>Chosen, every day: <em>you</em> have my heart.</>
            : <>Certified: <em>you</em> are my person.</>}
        </h3>
        <p className="bond-lede">
          {isValentine
            ? 'Not a grand promise to be perfect — just a real promise to keep showing up, growing together, and making room for joy.'
            : 'Lifetime tenure as my best friend, effective immediately. Not revocable by distance, busy weeks, or questionable life choices.'}
        </p>

        <div className="bond-grid">
          <ul className="bond-clauses">
            {clauses.map((clause, index) => (
              <li className="bond-clause" key={clause}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {clause}
              </li>
            ))}
          </ul>

          <aside className="bond-side">
            <p className="bond-meter-label">{isValentine ? 'Love, on purpose' : 'Attachment level'}</p>
            <p className="bond-meter-value">
              100<span>%</span>
            </p>
            <div className="bond-hearts" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Heart key={index} />
              ))}
            </div>
            <p className="bond-meter-note">
              {isValentine ? 'steady, sincere, and growing' : 'medically concerning, in the best way'}
            </p>
          </aside>
        </div>

        <footer className="bond-sign">
          <div className="bond-signature">
            <div>
              <p className="bond-signoff">
                {isValentine ? 'With all my heart,' : 'Signed, sealed &amp; emotionally attached,'}
              </p>
              <p className="bond-sign-name">{isValentine ? 'Always yours' : 'With warm wishes'}</p>
            </div>

            <span className="wax-seal bond-seal" aria-hidden="true">
              <Heart />
            </span>
          </div>

          <div className="bond-actions">
            {sealed ? (
              <p className="bond-confirm" role="status">
                <Check />
                {isValentine ? 'Promise made — and meant.' : 'Filed under: people I’m not letting go of.'}
              </p>
            ) : (
              <button type="button" className="btn btn-ink" onClick={seal}>
                <Heart />
                Make it official
              </button>
            )}
          </div>
        </footer>

        <p className="bond-terms">
          {isValentine
            ? 'No expiry date · No grand gestures required · Just care, honesty, and choosing each other.'
            : 'Terms: indefinite · Renewal: automatic · Cancellation: not available in this timeline.'}
        </p>

        {sealed && (
          <span className="bond-stamp" aria-hidden="true">
            {isValentine ? 'Heart' : 'Officially stuck'}
            <span>{isValentine ? 'promised' : 'with me'}</span>
          </span>
        )}
      </div>
    </article>
  )
}
