import { useState } from 'react'
import { FaClock, FaEnvelope, FaLocationDot, FaPhone } from 'react-icons/fa6'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const submit = (event) => { event.preventDefault(); setSubmitted(true); event.currentTarget.reset() }

  return (
    <>
      <section className="page-intro"><div className="container"><p className="eyebrow">Get in touch</p><h1>Contact the verification office</h1><p>We are available to help with questions about University of Dar es Salaam certificate verification.</p></div></section>
      <section className="section-padding"><div className="container"><div className="row g-5"><div className="col-lg-5"><div className="contact-list">
        <ContactItem icon={<FaLocationDot />} label="Address" value="University of Dar es Salaam, Mwalimu Julius Nyerere Mlimani Campus, Dar es Salaam, Tanzania" />
        <ContactItem icon={<FaPhone />} label="Phone" value="+255 22 241 0500" />
        <ContactItem icon={<FaEnvelope />} label="Email" value="info@udsm.ac.tz" />
        <ContactItem icon={<FaClock />} label="Office hours" value="Monday–Friday, 8:00 AM–4:00 PM" />
      </div><div className="map-placeholder"><FaLocationDot /><div><strong>UDSM Mlimani Campus</strong><span>Google Maps location placeholder</span></div></div></div>
        <div className="col-lg-7"><form className="contact-form" onSubmit={submit}><h2>Send us a message</h2><div className="row g-3"><div className="col-md-6"><label htmlFor="name">Full name</label><input id="name" required placeholder="Your name" /></div><div className="col-md-6"><label htmlFor="email">Email address</label><input id="email" type="email" required placeholder="you@example.com" /></div><div className="col-12"><label htmlFor="subject">Subject</label><input id="subject" required placeholder="How can we help?" /></div><div className="col-12"><label htmlFor="message">Message</label><textarea id="message" required rows="5" placeholder="Write your message" /></div></div>{submitted && <p className="form-success">Thank you. Your message has been received.</p>}<button className="btn btn-primary mt-4" type="submit">Send message</button></form></div></div></div></section>
    </>
  )
}

function ContactItem({ icon, label, value }) { return <div className="contact-item"><span>{icon}</span><div><strong>{label}</strong><p>{value}</p></div></div> }
