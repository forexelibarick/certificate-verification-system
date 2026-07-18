import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaXmark, FaXTwitter } from 'react-icons/fa6'
import { GovernmentMark, UniversityMark } from './BrandMark'

const links = [
  ['Home', '/'], ['Verify Certificate', '/verify'], ['About', '/about'], ['Contact', '/contact'], ['Admin Login', '/admin/login'],
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <div className="app-shell">
      <header>
        <div className="government-strip"><div className="container"><GovernmentMark className="government-strip-mark" /><span>THE UNITED REPUBLIC OF TANZANIA</span></div></div>
        <div className="institution-header"><div className="container institution-header-inner">
          <Link to="/" className="institution-identity" onClick={closeMenu}><UniversityMark className="institution-logo" /><div><p>Certificate verification portal</p><strong>UNIVERSITY OF DAR ES SALAAM</strong></div></Link>
          <div className="header-contact"><FaEnvelope /><span>Verification services<br /><a href="mailto:info@udsm.ac.tz">info@udsm.ac.tz</a></span></div>
        </div></div>
        <nav className="site-nav"><div className="container nav-inner"><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <FaXmark /> : <FaBars />}</button><div className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>{links.map(([label, to]) => <NavLink key={to} to={to} onClick={closeMenu} className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>{label}</NavLink>)}</div></div></nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><div className="footer-marks"><GovernmentMark /><UniversityMark /></div><h2>UNIVERSITY OF DAR ES SALAAM</h2><p>Certificate Verification System</p><div className="social-links"><a href="#facebook" aria-label="Facebook"><FaFacebookF /></a><a href="#twitter" aria-label="X"><FaXTwitter /></a><a href="#instagram" aria-label="Instagram"><FaInstagram /></a><a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a></div></div><div><h3>Quick links</h3><Link to="/">Home</Link><Link to="/verify">Verify Certificate</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div><div><h3>Contact information</h3><p>UDSM Mlimani Campus<br />Dar es Salaam, Tanzania</p><p>+255 22 241 0500<br />info@udsm.ac.tz</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} University of Dar es Salaam. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Service</a></div></div></div></footer>
    </div>
  )
}
