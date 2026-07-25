import { Link } from 'react-router-dom'
import { LogoIcon } from './Icons.jsx'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/">
        <LogoIcon />
        Volaren
      </Link>
      <div className="nav-links">
        <a className="nav-link" href="/#how-it-works">How it works</a>
        <Link className="nav-link" to="/opportunities">Opportunities</Link>
        <a className="nav-link" href="/#about">About</a>
        <Link className="btn-primary" to="/">Join waitlist</Link>
      </div>
    </nav>
  )
}

export default Navbar
