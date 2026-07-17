import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <span className="badge bg-primary-subtle text-primary mb-3">Secure verification portal</span>
          <h1 className="display-5 fw-bold mb-3">Verify academic certificates instantly</h1>
          <p className="lead text-muted mb-4">
            A modern platform for checking the authenticity of university certificates using secure Supabase-backed records and unique QR codes.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <Link className="btn btn-primary btn-lg" to="/verify">
              Verify a Certificate
            </Link>
            <Link className="btn btn-outline-primary btn-lg" to="/admin/login">
              Admin Access
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="fw-semibold mb-3">What this system offers</h3>
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0">QR-based certificate verification</li>
                <li className="list-group-item px-0">Protected admin dashboard</li>
                <li className="list-group-item px-0">Upload and manage certificates securely</li>
                <li className="list-group-item px-0">Instant public status checking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
