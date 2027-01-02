import logo from '../assets/logo.svg'
import { crisisLine, edLines, emergency } from '../data/helplines.js'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            {/* alt is empty because the name is written right next to it */}
            <img src={logo} alt="" className="footer__logo-img" />
            <span>recoverEDU</span>
          </div>
          <p className="footer__note">
            recoverEDU is a community, not a replacement for professional care.
          </p>
        </div>

        <div className="footer__help">
          <h2 className="footer__title">Help, any time you need it</h2>
          <ul className="footer__lines">
            <li>
              <span className="footer__name">{crisisLine.name}</span>
              <span className="footer__links">
                <a href={crisisLine.call}>Call 988</a>
                <a href={crisisLine.text}>Text 988</a>
              </span>
              <span className="footer__hours">{crisisLine.hours}</span>
            </li>
            {edLines.map((line) => (
              <li key={line.number}>
                <span className="footer__name">{line.name}</span>
                <a href={line.call}>{line.number}</a>
                <span className="footer__hours">{line.hours}</span>
              </li>
            ))}
            <li>
              <span className="footer__name">Emergency</span>
              <a href={emergency.call}>Call 911</a>
            </li>
          </ul>
        </div>

        <p className="footer__small">© {new Date().getFullYear()} recoverEDU</p>
      </div>
    </footer>
  )
}

export default Footer
