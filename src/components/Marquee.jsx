import { Star } from './Icons'

const ITEMS = [
  'funny',
  'a little mysterious',
  'mildly spooky',
  'thodi si shayari',
  'genuinely heartfelt',
  'zero coal',
  'extra marshmallows',
]

function MarqueeGroup({ items = ITEMS, hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="marquee-item" key={item}>
          <span>{item}</span>
          <Star className="marquee-star" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee({ occasion }) {
  const items =
    occasion === 'valentine'
      ? [
          'made for you',
          'secret admirer',
          'love notes',
          'poems & promises',
          'all my heart',
          'extra hugs',
        ]
      : ITEMS

  return (
    <div
      className="marquee"
      aria-label={
        occasion === 'valentine'
          ? 'Made for you, secret admirer, love notes, poems and promises'
          : 'Funny, mysterious, mildly spooky, a little shayari, genuinely heartfelt'
      }
    >
      <div className="marquee-track">
        <MarqueeGroup items={items} />
        <MarqueeGroup items={items} hidden />
      </div>
    </div>
  )
}
