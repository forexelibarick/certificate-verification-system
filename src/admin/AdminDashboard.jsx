import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import QRCode from 'react-qr-code'
import { supabase, supabaseConfigError } from '../services/supabaseClient'
import {
  createCertificate,
  deleteCertificate,
  getCertificates,
  updateCertificate,
  uploadCertificateFile,
  uploadQrCodeFile,
} from '../services/certificateService'

export default function AdminDashboard() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState({
    certificate_id: '',
    student_name: '',
    university_name: 'University of Dar es Salaam',
    programme: '',
    award_class: '',
    graduation_year: '',
    issue_date: '',
    status: 'Active',
  })
  const [message, setMessage] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const qrPreviewRef = useRef(null)
  const navigate = useNavigate()

  const loadCertificates = async () => {
    try {
      const data = await getCertificates()
      setCertificates(data)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const checkAuth = async () => {
      if (!supabase) {
        setMessage(supabaseConfigError)
        setLoading(false)
        return
      }

      const { data } = await supabase.auth.getSession()
      if (!data.session) {
        navigate('/admin/login')
        return
      }
      loadCertificates()
    }

    checkAuth()
  }, [navigate])

  const resetForm = () => {
    setDraft({
      certificate_id: '',
      student_name: '',
      university_name: 'University of Dar es Salaam',
      programme: '',
      award_class: '',
      graduation_year: '',
      issue_date: '',
      status: 'Active',
    })
    setSelectedFile(null)
    setEditingId(null)
  }

  const getVerificationUrl = (certificateId) => {
    const appUrl = import.meta.env.VITE_APP_URL || window.location.origin
    return `${appUrl.replace(/\/$/, '')}/verify/${encodeURIComponent(certificateId)}`
  }

  const uploadQrCodeToStorage = async (certificateId) => {
    const svgElement = qrPreviewRef.current?.querySelector('svg')
    if (!svgElement) {
      return ''
    }

    const serializer = new XMLSerializer()
    const svgMarkup = serializer.serializeToString(svgElement)
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' })
    const file = new File([blob], `${certificateId}.svg`, { type: 'image/svg+xml;charset=utf-8' })
    return uploadQrCodeFile(file, certificateId)
  }

  const handleCreate = async (event) => {
    event.preventDefault()
    setMessage('')

    try {
      const certificateId = draft.certificate_id.trim()
      const verificationUrl = getVerificationUrl(certificateId)
      let certificateFileUrl = draft.certificate_file_url || ''
      let qrCodeUrl = draft.qr_code_url || ''

      if (selectedFile) {
        certificateFileUrl = await uploadCertificateFile(selectedFile)
      }

      if (qrPreviewRef.current?.querySelector('svg')) {
        qrCodeUrl = await uploadQrCodeToStorage(certificateId)
      }

      const payload = {
        ...draft,
        certificate_id: certificateId,
        student_name: draft.student_name.trim(),
        university_name: draft.university_name.trim(),
        programme: draft.programme.trim(),
        award_class: draft.award_class.trim(),
        graduation_year: draft.graduation_year.trim(),
        issue_date: draft.issue_date.trim(),
        status: draft.status.trim(),
        certificate_file_url: certificateFileUrl,
        qr_code_url: qrCodeUrl || verificationUrl,
      }

      if (editingId) {
        await updateCertificate(editingId, payload)
        setMessage('Certificate updated successfully')
      } else {
        try {
          await createCertificate(payload)
          setMessage('Certificate created successfully')
        } catch (createError) {
          if (createError?.message?.toLowerCase().includes('qr_code_url') || createError?.message?.toLowerCase().includes('column')) {
            await createCertificate({
              ...payload,
              qr_code_url: undefined,
            })
            setMessage('Certificate created successfully')
          } else {
            throw createError
          }
        }
      }

      resetForm()
      loadCertificates()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteCertificate(id)
      setMessage('Certificate deleted')
      loadCertificates()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setDraft({
      certificate_id: item.certificate_id,
      student_name: item.student_name,
      university_name: item.university_name,
      programme: item.programme,
      award_class: item.award_class,
      graduation_year: item.graduation_year,
      issue_date: item.issue_date,
      status: item.status,
      certificate_file_url: item.certificate_file_url || '',
      qr_code_url: item.qr_code_url || '',
    })
  }

  const downloadQr = () => {
    const svgElement = qrPreviewRef.current?.querySelector('svg')
    if (!svgElement) return

    const serializer = new XMLSerializer()
    const svgMarkup = serializer.serializeToString(svgElement)
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${draft.certificate_id || 'certificate'}-qr.svg`
    link.click()
    URL.revokeObjectURL(url)
  }

  const filtered = certificates.filter((item) =>
    `${item.certificate_id} ${item.student_name}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="container py-5 admin-dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="eyebrow mb-2">University records system</p>
          <h2 className="fw-bold mb-1">Admin Dashboard</h2>
          <p className="text-muted mb-0">Manage certificates, upload records, and track verification status.</p>
        </div>
        <button
          className="btn btn-outline-secondary"
          onClick={async () => {
            if (supabase) {
              await supabase.auth.signOut()
            }
            navigate('/admin/login')
          }}
        >
          Logout
        </button>
      </div>

      {message ? <div className="alert alert-info">{message}</div> : null}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h4 className="fw-semibold mb-3">{editingId ? 'Edit Certificate' : 'Add Certificate'}</h4>
            <form onSubmit={handleCreate}>
              <input className="form-control mb-2" placeholder="Certificate ID" value={draft.certificate_id} onChange={(event) => setDraft({ ...draft, certificate_id: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Student Name" value={draft.student_name} onChange={(event) => setDraft({ ...draft, student_name: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Programme" value={draft.programme} onChange={(event) => setDraft({ ...draft, programme: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Award/Class" value={draft.award_class} onChange={(event) => setDraft({ ...draft, award_class: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Graduation Year" value={draft.graduation_year} onChange={(event) => setDraft({ ...draft, graduation_year: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Issue Date" value={draft.issue_date} onChange={(event) => setDraft({ ...draft, issue_date: event.target.value })} required />
              <input className="form-control mb-2" placeholder="Status" value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })} />
              <input className="form-control mb-2" type="file" onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} />
              <div className="d-flex gap-2 mt-2">
                <button className="btn btn-primary flex-grow-1" type="submit">{editingId ? 'Update' : 'Save'}</button>
                <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>Clear</button>
              </div>
            </form>

            {draft.certificate_id ? (
              <div className="mt-4 border rounded p-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0">QR Code</h6>
                  <button className="btn btn-sm btn-outline-primary" type="button" onClick={downloadQr}>Download</button>
                </div>
                <div ref={qrPreviewRef} className="d-flex justify-content-center p-2">
                  <QRCode value={getVerificationUrl(draft.certificate_id)} size={180} />
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-semibold mb-0">Certificates</h4>
              <input className="form-control w-50" placeholder="Search by certificate ID" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            {loading ? <p>Loading...</p> : null}
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Certificate ID</th>
                    <th>Student</th>
                    <th>Programme</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id}>
                      <td>{item.certificate_id}</td>
                      <td>{item.student_name}</td>
                      <td>{item.programme}</td>
                      <td>{item.status}</td>
                      <td>
                        <div className="d-flex gap-2 flex-wrap">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(item)}>Edit</button>
                          {item.certificate_file_url ? (
                            <a className="btn btn-sm btn-outline-secondary" href={item.certificate_file_url} target="_blank" rel="noreferrer">
                              View File
                            </a>
                          ) : null}
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
