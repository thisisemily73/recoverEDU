import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          {/* Put your logo file in src/assets and change the path below */}
          <img src={logo} alt="" className="navbar__logo-img" />
          <span>recoverEDU</span>
        </Link>
        <nav className="navbar__links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/guides">Guides</NavLink>
          <NavLink to="/garden">Garden</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
