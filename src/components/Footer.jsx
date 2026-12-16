import { ArrowUp, Star } from './Icons'

function FooterGroup({ hidden = false, occasion }) {
  const isValentine = occasion === 'valentine'
  return (
    <span className="footer-marquee-group" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((index) => (
        <span className="footer-marquee-item" key={index}>
          {isValentine ? 'happy valentine’s day' : 'merry christmas'}
          <Star />
          {isValentine ? 'all my love' : 'happy new year'}
          <Star />
        </span>
      ))}
    </span>
  )
}

export default function Footer({ recipient, sender, occasion }) {
  const year = new Date().getFullYear()
  const isValentine = occasion === 'valentine'

  return (
    <footer className="footer">
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-track">
          <FooterGroup occasion={occasion} />
          <FooterGroup hidden occasion={occasion} />
        </div>
      </div>

      <div className="container footer-inner">
        <p className="footer-kicker">
          <Star />
          One last thing
        </p>
        <h2 className="footer-title">
          {isValentine
            ? <>Keep choosing <em>each other.</em></>
            : <>Go make it a year <em>worth remembering.</em></>}
        </h2>
        <p className="footer-copy">
          {isValentine
            ? `Happy Valentine’s Day, ${recipient}. Here’s a little reminder that you deserve a love story full of care, laughter, and the small things.`
            : `Merry Christmas and a ridiculously happy New Year, ${recipient}. May the season bring you warmth, laughter, and a little magic.`}
        </p>

        <div className="footer-actions">
          <a href="#top" className="btn btn-gold">
            Back to the top
            <ArrowUp />
          </a>
          <p className="footer-sign">
            {isValentine
              ? <>Made with flowers, feelings &amp; questionable puns by <strong>{sender}</strong>.</>
              : <>Made with cocoa, chaos &amp; questionable puns by <strong>{sender}</strong>.</>}
          </p>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} · For {recipient}, obviously.
          </span>
          <span>
            {isValentine
              ? <>No hearts were broken. One secret admirer is still missing. <a href="#mystery">Reopen Case Nº 0214</a>.</>
              : <>No cookies were harmed. Santa’s, however, are missing. <a href="#mystery">Reopen Case Nº 1225</a>.</>}
          </span>
        </div>
      </div>
    </footer>
  )
}
