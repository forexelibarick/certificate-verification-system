import { FaArrowRight, FaBuildingColumns, FaGraduationCap, FaShieldHalved } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">About the service</p>
          <h1>Supporting trusted academic achievement</h1>
          <p>Our certificate verification service connects graduates, employers and institutions to official University of Dar es Salaam records.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <p className="eyebrow">The University</p>
              <h2>A leading centre of knowledge and public service</h2>
              <p className="text-secondary">The University of Dar es Salaam is committed to advancing knowledge, excellence and national development through teaching, research and public service.</p>
              <p className="text-secondary mb-0">This portal is an official digital channel for checking academic certificate details against securely maintained university records.</p>
            </div>
            <div className="col-lg-6">
              <div className="about-panel">
                <div className="about-icon"><FaBuildingColumns /></div>
                <h3>Our mission</h3>
                <p className="mb-0">To safeguard the integrity of academic awards while making verification faster, reliable and accessible.</p>
              </div>
            </div>
          </div>
          <div className="row g-4 mt-4">
            <InfoCard icon={<FaShieldHalved />} title="Certificate verification" text="Confirm certificate IDs and view official record details in seconds." />
            <InfoCard icon={<FaGraduationCap />} title="Digital transformation" text="A secure, modern service designed for a connected university community." />
            <InfoCard icon={<FaBuildingColumns />} title="Institutional trust" text="Help employers and partners make confident, well-informed decisions." />
          </div>
          <div className="mt-5">
            <Link className="btn btn-primary" to="/verify">Verify a certificate <FaArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

function InfoCard({ icon, title, text }) {
  return <div className="col-md-4"><article className="info-card"><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article></div>
}
