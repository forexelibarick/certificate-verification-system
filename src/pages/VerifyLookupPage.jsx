import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, supabaseConfigError } from '../services/supabaseClient'

export default function VerifyLookupPage() {
  const [certificateId, setCertificateId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    if (!supabase) {
      setError(supabaseConfigError)
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('certificates')
      .select('certificate_id')
      .eq('certificate_id', certificateId.trim())
      .single()

    setLoading(false)

    if (error || !data) {
      setError('No matching certificate was found.')
      return
    }

    navigate(`/verify/${data.certificate_id}`)
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow border-0 rounded-4 p-4">
            <h2 className="fw-bold mb-2">Verify Certificate</h2>
            <p className="text-muted mb-4">Enter a certificate ID to confirm its authenticity.</p>
            <form onSubmit={handleSubmit}>
              <label className="form-label" htmlFor="certificateId">
                Certificate ID
              </label>
              <input
                id="certificateId"
                className="form-control form-control-lg"
                placeholder="e.g. UDSM-2024-0001"
                value={certificateId}
                onChange={(event) => setCertificateId(event.target.value)}
              />
              {error ? <p className="text-danger mt-3">{error}</p> : null}
              <button className="btn btn-primary btn-lg w-100 mt-4" type="submit" disabled={loading}>
                {loading ? 'Checking...' : 'Verify Now'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
