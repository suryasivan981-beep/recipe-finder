import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loading, ErrorMessage } from '../components/Status'

export default function Category() {
  const { category } = useParams()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadMeals() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`,
          { signal: controller.signal },
        )
        if (!response.ok) throw new Error('Could not load recipes for this category.')
        const data = await response.json()
        setMeals(data.meals || [])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Please check your internet connection.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadMeals()
    return () => controller.abort()
  }, [category])

  return (
    <section className="content-page">
      <Link to="/recipes" className="back-link">← All categories</Link>
      <div className="page-heading">
        <span className="eyebrow">A TASTE OF SOMETHING GOOD</span>
        <h1>{decodeURIComponent(category)} recipes<span>.</span></h1>
        <p>Choose a dish to see its ingredients and instructions.</p>
      </div>
      {loading && <Loading label="Loading recipes..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && meals.length === 0 && <p className="empty-state">No recipes found in this category.</p>}
      {!loading && !error && meals.length > 0 && (
        <div className="meal-grid">
          {meals.map((meal) => (
            <Link className="meal-card" to={`/recipes/${encodeURIComponent(category)}/${meal.idMeal}`} key={meal.idMeal}>
              <div className="meal-image"><img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" /><span className="meal-arrow">↗</span></div>
              <h2>{meal.strMeal}</h2>
              <span className="card-subtitle">VIEW RECIPE</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}