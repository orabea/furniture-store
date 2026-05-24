import './UI.css'

export function Loader({ text = 'جاري التحميل...' }) {
  return (
    <div className="loader-wrap">
      <div className="loader-ring" />
      <p className="loader-text">{text}</p>
    </div>
  )
}

export function Input({ label, error, ...props }) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <input className={`field-input ${error ? 'field-error' : ''}`} {...props} />
      {error && <span className="field-msg">{error}</span>}
    </div>
  )
}

export function GoldButton({ children, loading, fullWidth, variant = 'gold', ...props }) {
  return (
    <button
      className={`gold-btn gold-btn--${variant} ${fullWidth ? 'gold-btn--full' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading ? <span className="btn-spinner" /> : children}
    </button>
  )
}

export function Alert({ type = 'error', message }) {
  if (!message) return null
  return <div className={`alert alert--${type}`}>{message}</div>
}
