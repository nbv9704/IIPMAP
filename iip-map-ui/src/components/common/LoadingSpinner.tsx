"use client"

// ============================================
// GENERAL LOADING SPINNER
// ============================================

interface LoadingSpinnerProps {
  text?: string
  size?: 'small' | 'medium' | 'large'
  className?: string
  textColor?: 'default' | 'white'
}

const LoadingSpinner = ({ 
  text = "Loading...", 
  size = 'medium',
  className = '',
  textColor = 'default'
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    small: 'loading-small',
    medium: 'loading-medium', 
    large: 'loading-large'
  }

  const textColorClass = textColor === 'white' ? 'loading-text-white' : ''

  return (
    <div className={`loading-container ${sizeClasses[size]} ${className}`}>
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {text && <p className={`loading-text ${textColorClass}`}>{text}</p>}
    </div>
  )
}

export default LoadingSpinner
