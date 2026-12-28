import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Loading, ErrorMessage } from '../components/Status'

const API = 'https://www.themealdb.com/api/json/v1/1/categories.php'

export default function Recipes() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadCategories(signal) {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(API, { signal })
      if (!response.ok) throw new Error('Could not load categories. Please try again.')
      const data = await response.json()
      setCategories(data.categories || [])
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'Please check your internet connection.')
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    loadCategories(controller.signal)
    return () => controller.abort()
  }, [])

  return (
    <section className="content-page">
      <div className="page-heading">
        <span className="eyebrow">EXPLORE THE COLLECTION</span>
        <h1>Find a category<span>.</span></h1>
        <p>What are you in the mood for today?</p>
      </div>
      {loading && <Loading label="Finding meal categories..." />}
      {error && <ErrorMessage message={error} onRetry={() => {
        const controller = new AbortController()
        loadCategories(controller.signal)
      }} />}
      {!loading && !error && (
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" to={`/recipes/${encodeURIComponent(category.strCategory)}`} key={category.idCategory}>
              <img src={category.strCategoryThumb} alt={category.strCategory} />
              <div className="category-card-info"><div><h2>{category.strCategory}</h2><span>Explore recipes</span></div><span className="round-arrow">↗</span></div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}