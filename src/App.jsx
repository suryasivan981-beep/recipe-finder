import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Recipes from './pages/Recipes'
import Category from './pages/Category'
import RecipeDetails from './pages/RecipeDetails'
import Login from './pages/Login'
import Signup from './pages/Signup'

export default function App() {
  const [user, setUser] = useState(() => localStorage.getItem('recipeUser') || '')

  function handleLogin(name) {
    localStorage.setItem('recipeUser', name)
    setUser(name)
  }

  function handleLogout() {
    localStorage.removeItem('recipeUser')
    setUser('')
  }

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={handleLogout} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:category" element={<Category />} />
          <Route path="/recipes/:category/:id" element={<RecipeDetails />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onSignup={handleLogin} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}