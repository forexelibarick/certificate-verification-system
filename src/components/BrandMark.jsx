import { useState } from 'react'

import universityLogo from '../assets/logo.png'

export function UniversityMark({ className = '' }) {
  const [hasImageError, setHasImageError] = useState(false)

  if (hasImageError) {
    return <span className={`brand-mark brand-mark--university ${className}`} aria-label="University of Dar es Salaam">UD</span>
  }

  return (
    <img
      className={`brand-image ${className}`}
      src={universityLogo}
      alt="University of Dar es Salaam logo"
      onError={() => setHasImageError(true)}
    />
  )
}

export function GovernmentMark({ className = '' }) {
  return <span className={`brand-mark brand-mark--government ${className}`} aria-label="Government of the United Republic of Tanzania">TZ</span>
}
