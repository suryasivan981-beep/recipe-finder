import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    if (!name.trim() || !password.trim()) {
      setError('Please enter your name/email and password.')
      return
    }
    onLogin(name.trim().split('@')[0])
    navigate('/')
  }

  return (
    <section className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Good to see<br />you<span>.</span></h1>
        <p>Sign in to continue exploring.</p>
        <label>Name or email<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name or email" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="button auth-submit" type="submit">Login ↗</button>
        <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
        <small className="demo-note">Demo form: account details are not sent to a server.</small>
      </form>
    </section>
  )
}