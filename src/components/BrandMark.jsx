import universityLogo from '../assets/logo.jpeg'

export function UniversityMark({ className = '' }) {
  return (
    <img
      className={`brand-image university-logo ${className}`}
      src={universityLogo}
      alt="University of Dar es Salaam logo"
    />
  )
}
