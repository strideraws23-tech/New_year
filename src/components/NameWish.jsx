import { useRef, useState } from 'react'
import { romanticWishes, valentineWishes } from '../data'
import { Heart, Refresh, Sparkles } from './Icons'

export default function NameWish({ onCelebrate, occasion }) {
  const [wishIndex, setWishIndex] = useState(0)
  const lastIndex = useRef(0)
  const isValentine = occasion === 'valentine'
  const wishes = isValentine ? valentineWishes : romanticWishes
  const wish = wishes[wishIndex]

  const anotherWish = () => {
    let nextIndex = Math.floor(Math.random() * wishes.length)
    if (wishes.length > 1 && nextIndex === lastIndex.current) {
      nextIndex = (nextIndex + 1) % wishes.length
    }
    lastIndex.current = nextIndex
    setWishIndex(nextIndex)
    onCelebrate?.()
  }

  return (
    <div className="namewish reveal">
      <span className="tape tape-namewish-left" aria-hidden="true" />
      <span className="tape tape-namewish-right" aria-hidden="true" />

      <div className="namewish-head">
        <div className="namewish-head-copy">
          <p className="namewish-kicker">
            <Sparkles />
            A name-free note
          </p>
          <h3 className="namewish-title">
            All the feeling, <em>no names needed.</em>
          </h3>
          <p className="namewish-copy">
            A little message from the heart for whoever makes your days brighter.
          </p>
        </div>

        <span className="wax-seal namewish-seal" aria-hidden="true">
          <Heart />
        </span>
      </div>

      <div
        className="namewish-result"
        key={wishIndex}
        role="status"
        aria-live="polite"
      >
        <p className="namewish-for">{isValentine ? 'A Valentine wish' : 'A holiday wish'}</p>
        <h4 className="namewish-name">Just for you</h4>
        <blockquote className="namewish-quote">
          {wish.text.replace(/\{name\}/g, 'my love')}
        </blockquote>
        <p className="namewish-tag">— {wish.tag}</p>

        <div className="namewish-actions">
          <button type="button" className="btn btn-ink" onClick={anotherWish}>
            <Refresh />
            Another wish
          </button>
        </div>
      </div>
    </div>
  )
}
