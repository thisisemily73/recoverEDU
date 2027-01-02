import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="recoverEDU home">
          <img src={logo} alt="" width="46" height="46" />
          <span className="navbar__wordmark">recoverEDU</span>
        </Link>

        <nav aria-label="Main" className="navbar__links">
          <Link to="/learn">Learn</Link>
          <a href="#">Stories</a>
          <a href="#help">Get help</a>
          <a href="#">About</a>
          <a href="#help" className="navbar__help">Get help now</a>
        </nav>
      </div>
    </header>
  );
}