import { useState } from 'react'
import { bestieClauses } from '../data'
import { Check, Heart } from './Icons'

export default function BestieBond({ recipient, sender, onCelebrate }) {
  const [sealed, setSealed] = useState(false)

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
            The bestie clause
          </p>
          <p className="bond-serial">Certificate No. 001 · Non-transferable</p>
        </header>

        <h3 className="bond-title">
          Certified: <em>{recipient}</em> is my person.
        </h3>
        <p className="bond-lede">
          Lifetime tenure as my best friend, effective immediately. Not revocable by distance, busy
          weeks, or questionable life choices.
        </p>

        <div className="bond-grid">
          <ul className="bond-clauses">
            {bestieClauses.map((clause) => (
              <li className="bond-clause" key={clause.no}>
                <span>{clause.no}</span>
                {clause.text}
              </li>
            ))}
          </ul>

          <aside className="bond-side">
            <p className="bond-meter-label">Attachment level</p>
            <p className="bond-meter-value">
              100<span>%</span>
            </p>
            <div className="bond-hearts" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Heart key={index} />
              ))}
            </div>
            <p className="bond-meter-note">medically concerning, in the best way</p>
          </aside>
        </div>

        <footer className="bond-sign">
          <div className="bond-signature">
            <div>
              <p className="bond-signoff">Signed, sealed &amp; emotionally attached,</p>
              <p className="bond-sign-name">{sender}</p>
            </div>

            <span className="wax-seal bond-seal" aria-hidden="true">
              <Heart />
            </span>
          </div>

          <div className="bond-actions">
            {sealed ? (
              <p className="bond-confirm" role="status">
                <Check />
                Filed under: people I’m not letting go of.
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
          Terms: indefinite · Renewal: automatic · Cancellation: not available in this timeline.
        </p>

        {sealed && (
          <span className="bond-stamp" aria-hidden="true">
            Officially stuck
            <span>with me</span>
          </span>
        )}
      </div>
    </article>
  )
}
