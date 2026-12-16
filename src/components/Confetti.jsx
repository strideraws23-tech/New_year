import { useState } from 'react'

const COLORS = ['#f6c453', '#e8574f', '#48a585', '#f7eedf', '#9fb8ff', '#ff9d76', '#c7f36b']

export default function Confetti({ burstId }) {
  const [pieces] = useState(() =>
    Array.from({ length: 110 }, (_, index) => {
      const r = Math.sin((index + burstId * 13) * 12.9898) * 43758.5453
      const rand = r - Math.floor(r)
      const r2 = Math.sin((index + burstId * 29) * 78.233) * 12543.123
      const rand2 = r2 - Math.floor(r2)
      const r3 = Math.sin((index + burstId * 47) * 39.425) * 23421.631
      const rand3 = r3 - Math.floor(r3)
      const shape = index % 4

      return {
        id: index,
        left: rand2 * 100,
        color: COLORS[index % COLORS.length],
        width: shape === 3 ? 9 : 7 + rand3 * 7,
        height: shape === 3 ? 9 : shape === 2 ? 18 : 10 + rand * 8,
        drift: (rand3 - 0.5) * 46,
        spin: (rand2 > 0.5 ? 1 : -1) * (360 + rand * 720),
        delay: rand * 0.7,
        duration: 2.8 + rand2 * 2.1,
        radius: shape === 3 ? '50%' : shape === 1 ? '999px' : '2px',
      }
    }),
  )

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}vw`,
            width: `${piece.width}px`,
            height: `${piece.height}px`,
            background: piece.color,
            borderRadius: piece.radius,
            '--drift': `${piece.drift}vw`,
            '--spin': `${piece.spin}deg`,
            '--delay': `${piece.delay}s`,
            '--dur': `${piece.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
