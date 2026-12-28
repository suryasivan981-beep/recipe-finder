import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate()

  function logout() {
    onLogout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">✳</span> greenplate</Link>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="welcome-user">Hi, {user}</span>
            <button className="button button-small button-outline" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="login-link" to="/login">Login</Link>
            <Link className="button button-small" to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </header>
  )
}