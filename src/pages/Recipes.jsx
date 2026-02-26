import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

export default function Recipes() {
    const [query, setQuery] = useState('chicken')
    const [inputValue, setInputValue] = useState('')
    const [meals, setMeals] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [selected, setSelected] = useState(null)

    const fetchMeals = useCallback(async (searchTerm) => {
        setLoading(true)
        setError('')
        setMeals([])
        try {
            const res = await axios.get(
                `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
            )
            if (res.data.meals) {
                setMeals(res.data.meals)
            } else {
                setError(`No recipes found for "${searchTerm}". Try a different search term.`)
            }
        } catch {
            setError('Failed to fetch recipes. Please check your connection.')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchMeals(query)
    }, [query, fetchMeals])

    const handleSearch = (e) => {
        e.preventDefault()
        if (inputValue.trim()) {
            setQuery(inputValue.trim())
        }
    }

    const getIngredients = (meal) => {
        const ingredients = []
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`]
            const measure = meal[`strMeasure${i}`]
            if (ingredient && ingredient.trim()) {
                ingredients.push({ name: ingredient, measure: measure?.trim() || '' })
            }
        }
        return ingredients
    }

    const popularSearches = ['Pasta', 'Chicken', 'Beef', 'Pizza', 'Sushi', 'Curry', 'Soup', 'Salad']

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1><i className="fa-solid fa-utensils"></i> Recipes</h1>
                    <p>Discover meals from around the world via TheMealDB API</p>
                </div>
            </div>
            <div className="container recipes-container">
                <form className="weather-search-box" onSubmit={handleSearch}>
                    <input
                        type="text"
                        className="form-control search-input flex-grow-1"
                        placeholder="Search recipes (e.g. pasta, burger, sushi)..."
                        value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        id="recipe-search"
                    />
                    <button
                        type="submit"
                        className="btn-primary-custom"
                        style={{ background: 'linear-gradient(135deg, #f72585, #f59e0b)', whiteSpace: 'nowrap' }}
                    >
                        <i className="fa-solid fa-magnifying-glass"></i> Search
                    </button>
                </form>
                <div className="d-flex flex-wrap gap-2 mb-4">
                    {popularSearches.map(term => (
                        <button
                            key={term}
                            className="btn-outline-custom"
                            style={{ fontSize: '0.82rem', padding: '5px 14px', borderColor: query === term ? '#f72585' : undefined, color: query === term ? '#f72585' : undefined }}
                            onClick={() => { setInputValue(term); setQuery(term); }}
                        >
                            {term}
                        </button>
                    ))}
                </div>
                {loading && (
                    <div className="loading-container">
                        <div className="spinner" style={{ borderTopColor: '#f72585' }} />
                        <p>Finding recipes...</p>
                    </div>
                )}
                {error && <div className="error-box"><p><i className="fa-solid fa-utensils"></i> {error}</p></div>}
                {!loading && meals.length > 0 && (
                    <>
                        <p className="results-count mb-4">
                            Found <strong style={{ color: '#fff' }}>{meals.length}</strong> recipes for "{query}"
                        </p>
                        <div className="row g-4">
                            {meals.map(meal => (
                                <div key={meal.idMeal} className="col-sm-6 col-md-4 col-lg-3">
                                    <div className="recipe-card" onClick={() => setSelected(meal)}>
                                        <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-thumb" loading="lazy" />
                                        <div className="recipe-body">
                                            <span className="recipe-category">{meal.strCategory}</span>
                                            <p className="recipe-name">{meal.strMeal}</p>
                                            <p className="recipe-area"><i className="fa-solid fa-location-dot"></i> {meal.strArea || 'International'}</p>
                                            <button
                                                className="btn-primary-custom mt-2"
                                                style={{ background: 'linear-gradient(135deg, #f72585, #f59e0b)', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}
                                                onClick={e => { e.stopPropagation(); setSelected(meal) }}
                                            >
                                                View Recipe
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
            {selected && (
                <div className="recipe-modal-overlay" onClick={() => setSelected(null)}>
                    <div className="recipe-modal" onClick={e => e.stopPropagation()}>
                        <div className="recipe-modal-header">
                            <img src={selected.strMealThumb} alt={selected.strMeal} />
                            <button className="recipe-modal-close" onClick={() => setSelected(null)}>
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div className="recipe-modal-body">
                            <h2 className="recipe-modal-title">{selected.strMeal}</h2>
                            <div className="recipe-meta">
                                <span className="recipe-category">{selected.strCategory}</span>
                                <span className="tech-badge"><i className="fa-solid fa-location-dot"></i> {selected.strArea || 'International'}</span>
                                {selected.strYoutube && (
                                    <a
                                        href={selected.strYoutube}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="tech-badge"
                                        style={{ textDecoration: 'none', color: '#ff4444', borderColor: 'rgba(255,68,68,0.3)', background: 'rgba(255,68,68,0.1)' }}
                                    >
                                        <i className="fa-brands fa-youtube"></i> YouTube
                                    </a>
                                )}
                            </div>
                            <h5 style={{ fontWeight: 700, marginBottom: 12 }}><i className="fa-solid fa-list"></i> Ingredients</h5>
                            <div className="ingredients-grid" style={{ marginBottom: 28 }}>
                                {getIngredients(selected).map((ing, i) => (
                                    <div key={i} className="ingredient-chip">
                                        <div style={{ fontWeight: 600, fontSize: '0.82rem' }}>{ing.name}</div>
                                        {ing.measure && <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginTop: 2 }}>{ing.measure}</div>}
                                    </div>
                                ))}
                            </div>
                            <h5 style={{ fontWeight: 700, marginBottom: 12 }}><i className="fa-solid fa-book-open"></i> Instructions</h5>
                            <p className="instructions-text">{selected.strInstructions}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
