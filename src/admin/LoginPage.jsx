import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, supabaseConfigError } from '../services/supabaseClient'
import { GovernmentMark, UniversityMark } from '../components/BrandMark'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const checkSession = async () => {
      if (!supabase) {
        setMessage(supabaseConfigError)
        return
      }

      const { data } = await supabase.auth.getSession()
      if (data.session) {
        navigate('/admin/dashboard')
      }
    }

    checkSession()
  }, [navigate])

  const handleLogin = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    if (!supabase) {
      setMessage(supabaseConfigError)
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    navigate('/admin/dashboard')
  }

  return (
    <div className="admin-login-page">
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <div className="card shadow border-0 rounded-4 p-4 admin-login-card">
            <div className="admin-login-marks"><GovernmentMark /><UniversityMark /></div>
            <p className="eyebrow mb-2">University records system</p>
            <h2 className="fw-bold mb-2">Admin Login</h2>
            <p className="text-muted mb-4">Use your Supabase-authenticated admin account to manage certificates.</p>
            <form onSubmit={handleLogin}>
              <label className="form-label" htmlFor="email">Email</label>
              <input id="email" className="form-control mb-3" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              <label className="form-label" htmlFor="password">Password</label>
              <input id="password" className="form-control mb-3" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
              {message ? <p className="text-danger">{message}</p> : null}
              <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
