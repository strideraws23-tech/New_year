import { Star } from './Icons'

const LINKS = [
  { id: 'funny', no: '01', label: 'Cheer' },
  { id: 'mystery', no: '02', label: 'Mystery' },
  { id: 'spooky', no: '03', label: 'Spooks' },
  { id: 'shayari', no: '04', label: 'Shayari' },
  { id: 'wish', no: '05', label: 'Wishes' },
]

export default function Nav({ active, progress, occasion }) {
  const isValentine = occasion === 'valentine'
  const links = isValentine
    ? [
        { id: 'valentine', no: '01', label: 'Games' },
        { id: 'mystery', no: '02', label: 'Mystery' },
        { id: 'spooky', no: '03', label: 'Love notes' },
        { id: 'shayari', no: '04', label: 'Poems' },
        { id: 'wish', no: '05', label: 'Love letter' },
      ]
    : LINKS

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="nav-wrap">
        <nav className="nav-pill" aria-label="Main navigation">
          <a
            href="#top"
            className="brand"
            aria-label={`${isValentine ? 'Valentine love story' : 'Merry and Mysterious'} — back to top`}
          >
            <span className="brand-mark">
              <Star />
            </span>
            <span className="brand-text">
              {isValentine ? (
                <>our <em>love story</em></>
              ) : (
                <>merry <em>&amp;</em> mysterious</>
              )}
            </span>
          </a>

          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  <span className="nav-no">{link.no}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
