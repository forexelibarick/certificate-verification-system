import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowRight, FaQrcode } from 'react-icons/fa6'
import { supabase, supabaseConfigError } from '../services/supabaseClient'
import { GovernmentMark, UniversityMark } from '../components/BrandMark'

export default function VerifyLookupPage() {
  const [certificateId, setCertificateId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const handleSubmit = async (event) => {
    event.preventDefault(); setLoading(true); setError('')
    if (!supabase) { setError(supabaseConfigError); setLoading(false); return }
    const { data, error: lookupError } = await supabase.from('certificates').select('certificate_id').eq('certificate_id', certificateId.trim()).single()
    setLoading(false)
    if (lookupError || !data) { setError('No matching certificate was found. Please check the certificate ID and try again.'); return }
    navigate(`/verify/${data.certificate_id}`)
  }
  return <section className="verify-page section-padding"><div className="container"><div className="row justify-content-center"><div className="col-lg-8"><div className="verify-panel"><div className="verify-panel-header"><GovernmentMark /><UniversityMark /><div><p>University of Dar es Salaam</p><h1>Verify Certificate</h1></div></div><div className="verify-panel-body"><div className="verify-icon"><FaQrcode /></div><h2>Certificate verification</h2><p>Enter a Certificate ID to confirm that an academic award is recorded by the University of Dar es Salaam.</p><form onSubmit={handleSubmit}><label htmlFor="certificateId">Certificate ID</label><div className="verify-form-row"><input id="certificateId" required placeholder="e.g. UDSM-2024-0001" value={certificateId} onChange={(event) => setCertificateId(event.target.value)} /><button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Checking...' : <>Verify Certificate <FaArrowRight /></>}</button></div>{error && <p className="lookup-error" role="alert">{error}</p>}</form></div></div></div></div></div></section>
}
