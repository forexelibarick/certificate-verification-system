import { Link } from 'react-router-dom'
import { FaArrowRight, FaBolt, FaFileShield, FaQrcode, FaShieldHalved } from 'react-icons/fa6'
import { UniversityMark } from '../components/BrandMark'

const features = [
  [FaQrcode, 'QR Code Verification', 'Scan a certificate QR code to access its official verification record.'],
  [FaBolt, 'Instant Validation', 'Confirm credentials quickly with a secure certificate ID lookup.'],
  [FaFileShield, 'Secure Digital Records', 'University records are protected and maintained in a controlled system.'],
  [FaShieldHalved, 'Trusted Academic Certificates', 'Make informed decisions using verified academic information.'],
]

export default function HomePage() {
  return (
    <>
      <section className="hero-section"><div className="hero-overlay" /><div className="container hero-content"><div className="hero-kicker"><UniversityMark /> Official verification service</div><h1>Certificate<br /><em>Verification System</em></h1><p>Verify academic certificates securely using QR codes and Certificate IDs.</p><div className="hero-actions"><Link className="btn btn-primary" to="/verify">Verify Certificate <FaArrowRight /></Link><Link className="btn btn-hero-outline" to="/about">Learn More</Link></div></div></section>
      <section className="trust-bar"><div className="container"><span>OFFICIAL UNIVERSITY RECORDS</span><p>Secure, trusted and accessible verification for graduates, employers and institutions.</p></div></section>
      <section className="section-padding features-section"><div className="container"><div className="section-heading"><p className="eyebrow">How we help</p><h2>Verify with confidence</h2><p>Our digital platform makes certificate verification straightforward while upholding the integrity of University of Dar es Salaam awards.</p></div><div className="row g-4">{features.map(([Icon, title, text]) => <div className="col-sm-6 col-lg-3" key={title}><article className="feature-card"><span className="feature-icon"><Icon /></span><h3>{title}</h3><p>{text}</p></article></div>)}</div></div></section>
      <section className="cta-section"><div className="container cta-content"><div><p className="eyebrow">Ready to begin?</p><h2>Check a certificate in moments.</h2></div><Link className="btn btn-light" to="/verify">Verify Certificate <FaArrowRight /></Link></div></section>
    </>
  )
}
