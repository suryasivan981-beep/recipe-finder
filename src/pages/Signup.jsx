import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup({ onSignup }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please complete all fields.')
      return
    }
    onSignup(name.trim())
    navigate('/')
  }

  return (
    <section className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">JOIN THE TABLE</span>
        <h1>Make room<br />for <em>delicious.</em></h1>
        <p>Create your recipe-finder profile.</p>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
        <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="button auth-submit" type="submit">Create account ↗</button>
        <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
        <small className="demo-note">Demo form: account details are not sent to a server.</small>
      </form>
    </section>
  )
}