import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import VerifyLookupPage from './pages/VerifyLookupPage'
import VerifyPage from './pages/VerifyPage'
import LoginPage from './admin/LoginPage'
import AdminDashboard from './admin/AdminDashboard'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/verify" element={<VerifyLookupPage />} />
          <Route path="/verify/:certificate_id" element={<VerifyPage />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
