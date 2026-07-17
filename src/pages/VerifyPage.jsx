import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase, supabaseConfigError } from '../services/supabaseClient'

export default function VerifyPage() {
  const { certificate_id: certificateId } = useParams()
  const [certificate, setCertificate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadCertificate = async () => {
      if (!certificateId) {
        setError('No certificate identifier was provided.')
        setLoading(false)
        return
      }

      if (!supabase) {
        setError(supabaseConfigError)
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .eq('certificate_id', certificateId)
        .single()

      if (error) {
        setError('This certificate could not be verified.')
        setLoading(false)
        return
      }

      setCertificate(data)
      setLoading(false)
    }

    loadCertificate()
  }, [certificateId])

  if (loading) {
    return (
      <div className="container py-5">
        <div className="card shadow-sm p-4">
          <p className="mb-0">Checking certificate details...</p>
        </div>
      </div>
    )
  }

  if (error || !certificate) {
    return (
      <div className="container py-5">
        <div className="card shadow-sm border-danger p-4">
          <h2 className="text-danger">Verification failed</h2>
          <p className="mb-0">The certificate ID provided could not be found in the system.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0 rounded-4 overflow-hidden">
            <div className="bg-primary text-white p-4">
              <h2 className="fw-bold mb-1">Certificate Verification</h2>
              <p className="mb-0">Verified and authenticated by the university records system.</p>
            </div>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <p className="text-success fw-semibold mb-1">Verified</p>
                  <h3 className="fw-bold">{certificate.student_name}</h3>
                </div>
                <span className="badge bg-success fs-6">Active</span>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <p className="text-muted mb-1">Certificate ID</p>
                  <p className="fw-semibold">{certificate.certificate_id}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">University</p>
                  <p className="fw-semibold">{certificate.university_name}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Programme</p>
                  <p className="fw-semibold">{certificate.programme}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Award/Class</p>
                  <p className="fw-semibold">{certificate.award_class}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Graduation Year</p>
                  <p className="fw-semibold">{certificate.graduation_year}</p>
                </div>
                <div className="col-md-6">
                  <p className="text-muted mb-1">Issue Date</p>
                  <p className="fw-semibold">{certificate.issue_date}</p>
                </div>
              </div>

              {certificate.certificate_file_url ? (
                <div className="mt-4 d-flex gap-2 flex-wrap">
                  <a className="btn btn-outline-primary" href={certificate.certificate_file_url} target="_blank" rel="noreferrer">
                    View Certificate
                  </a>
                  <a className="btn btn-outline-secondary" href={certificate.certificate_file_url} download>
                    Download Certificate
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
