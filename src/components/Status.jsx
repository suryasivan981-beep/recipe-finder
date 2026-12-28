export function Loading({ label = 'Loading delicious things...' }) {
  return <div className="status"><span className="spinner" />{label}</div>
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <strong>Oops! Something went wrong.</strong>
      <p>{message}</p>
      {onRetry && <button className="button button-small" onClick={onRetry}>Try again</button>}
    </div>
  )
}