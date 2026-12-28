import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loading, ErrorMessage } from '../components/Status'

export default function RecipeDetails() {
  const { category, id } = useParams()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadMeal() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`, { signal: controller.signal })
        if (!response.ok) throw new Error('Could not load this recipe.')
        const data = await response.json()
        if (!data.meals?.length) throw new Error('Recipe not found.')
        setMeal(data.meals[0])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Please check your internet connection.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadMeal()
    return () => controller.abort()
  }, [id])

  const ingredients = meal ? Array.from({ length: 20 }, (_, index) => ({
    name: meal[`strIngredient${index + 1}`]?.trim(),
    measure: meal[`strMeasure${index + 1}`]?.trim(),
  })).filter((item) => item.name) : []

  return (
    <section className="content-page detail-page">
      <Link to={`/recipes/${encodeURIComponent(category)}`} className="back-link">← Back to {decodeURIComponent(category)}</Link>
      {loading && <Loading label="Preparing your recipe..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && meal && (
        <>
          <div className="detail-hero">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <div className="detail-title">
              <span className="eyebrow">{meal.strArea || 'WORLD'} CUISINE · {meal.strCategory}</span>
              <h1>{meal.strMeal}<span>.</span></h1>
              <p>A delicious dish to try in your own kitchen.</p>
              {meal.strSource && <a className="text-link" href={meal.strSource} target="_blank" rel="noreferrer">Original source ↗</a>}
              {meal.strYoutube && <a className="text-link" href={meal.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
            </div>
          </div>
          <div className="detail-columns">
            <section className="ingredients-panel">
              <span className="eyebrow">WHAT YOU'LL NEED</span>
              <h2>Ingredients</h2>
              <ul className="ingredient-list">
                {ingredients.map((item, index) => <li key={index}><span>{item.name}</span><b>{item.measure}</b></li>)}
              </ul>
            </section>
            <section className="instructions-panel">
              <span className="eyebrow">LET'S GET COOKING</span>
              <h2>Instructions</h2>
              <p className="instructions-text">{meal.strInstructions}</p>
            </section>
          </div>
        </>
      )}
    </section>
  )
}