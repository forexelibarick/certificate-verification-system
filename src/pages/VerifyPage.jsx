import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FaCircleCheck, FaDownload, FaPrint, FaTriangleExclamation } from 'react-icons/fa6'
import { supabase, supabaseConfigError } from '../services/supabaseClient'
import { GovernmentMark, UniversityMark } from '../components/BrandMark'

const DetailRow = ({ label, value }) => <tr><th>{label}</th><td>{value || '—'}</td></tr>

export default function VerifyPage() {
  const { certificateId } = useParams()
  const [certificate, setCertificate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => { const load = async () => { if (!certificateId) { setError('No certificate identifier was provided.'); setLoading(false); return } if (!supabase) { setError(supabaseConfigError); setLoading(false); return }; const { data, error: lookupError } = await supabase.from('certificates').select('*').eq('certificate_id', certificateId).single(); if (lookupError || !data) setError('This certificate could not be verified.'); else setCertificate(data); setLoading(false) }; load() }, [certificateId])
  if (loading) return <section className="section-padding"><div className="container"><div className="verification-card loading-card">Checking official certificate details...</div></div></section>
  if (error || !certificate) return <section className="section-padding"><div className="container"><div className="verification-card invalid-card"><div className="verification-card-header"><GovernmentMark /><UniversityMark /><p>University of Dar es Salaam</p></div><span className="status-badge status-badge--invalid"><FaTriangleExclamation /> INVALID</span><h1>Certificate not verified</h1><p>The certificate ID provided could not be found in the University records system.</p></div></div></section>
  const isValid = !certificate.status || certificate.status.toLowerCase() === 'active' || certificate.status.toLowerCase() === 'verified'
  return <section className="section-padding verification-page"><div className="container"><div className="verification-card"><div className="verification-card-header"><GovernmentMark /><UniversityMark /><div><p>UNIVERSITY OF DAR ES SALAAM</p><h1>Certificate Verification Result</h1></div></div><div className="verification-card-body"><div className="result-heading"><div><span className={`status-badge ${isValid ? 'status-badge--valid' : 'status-badge--invalid'}`}>{isValid ? <FaCircleCheck /> : <FaTriangleExclamation />}{isValid ? ' VERIFIED' : ' INVALID'}</span><h2>{certificate.student_name}</h2><p>Certificate ID: <strong>{certificate.certificate_id}</strong></p></div></div><div className="table-responsive"><table className="certificate-table"><tbody><DetailRow label="University" value={certificate.university_name || 'University of Dar es Salaam'} /><DetailRow label="Programme" value={certificate.programme} /><DetailRow label="Award / Class" value={certificate.award_class} /><DetailRow label="Graduation Year" value={certificate.graduation_year} /><DetailRow label="Issue Date" value={certificate.issue_date} /><DetailRow label="Record Status" value={certificate.status || 'Active'} /></tbody></table></div><div className="verification-actions">{certificate.certificate_file_url && <a className="btn btn-primary" href={certificate.certificate_file_url} download><FaDownload /> Download PDF</a>}<button className="btn btn-outline-primary" onClick={() => window.print()}><FaPrint /> Print</button></div></div></div></div></section>
}
