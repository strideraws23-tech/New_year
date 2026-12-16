function makeRandom(seed) {
  let state = seed % 2147483647
  if (state <= 0) state += 2147483646
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

export default function Snow({ count = 28, seed = 7, dim = false }) {
  const random = makeRandom(seed)
  const flakes = Array.from({ length: count }, (_, index) => ({
    id: index,
    left: random() * 100,
    size: 1.6 + random() * 4.2,
    duration: 9 + random() * 13,
    delay: -(random() * 22),
    drift: (random() - 0.5) * 160,
    opacity: 0.3 + random() * 0.55,
  }))

  return (
    <div className={`snow ${dim ? 'snow-dim' : ''}`} aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            '--x': `${flake.left}%`,
            '--size': `${flake.size}px`,
            '--dur': `${flake.duration}s`,
            '--delay': `${flake.delay}s`,
            '--drift': `${flake.drift}px`,
            '--op': flake.opacity,
          }}
        />
      ))}
    </div>
  )
}
