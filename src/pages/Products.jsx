import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const CATEGORIES = ['All', 'electronics', 'jewelery', "men's clothing", "women's clothing"]

export default function Products() {
    const [products, setProducts] = useState([])
    const [filtered, setFiltered] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products')
                setProducts(res.data)
                setFiltered(res.data)
            } catch {
                setError('Failed to load products. Please try again.')
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    useEffect(() => {
        let result = products
        if (category !== 'All') {
            result = result.filter(p => p.category === category)
        }
        if (search.trim()) {
            const q = search.toLowerCase()
            result = result.filter(p => p.title.toLowerCase().includes(q))
        }
        setFiltered(result)
    }, [search, category, products])

    const renderStars = (rate) => {
        return '★'.repeat(Math.round(rate)) + '☆'.repeat(5 - Math.round(rate))
    }

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1><i className="fa-solid fa-bag-shopping"></i> Products</h1>
                    <p>Browse our catalog powered by FakeStore API</p>
                </div>
            </div>
            <div className="container products-container">
                <div className="products-filters">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ flex: '1', minWidth: 200 }}
                    />
                    <select
                        className="search-input"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        style={{ minWidth: 180 }}
                    >
                        {CATEGORIES.map(c => (
                            <option key={c} value={c}>{c === 'All' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}</option>
                        ))}
                    </select>
                </div>
                {loading && (
                    <div className="loading-container">
                        <div className="spinner" />
                        <p>Loading products...</p>
                    </div>
                )}
                {error && <div className="error-box"><p><i className="fa-solid fa-triangle-exclamation"></i> {error}</p></div>}
                {!loading && !error && (
                    <>
                        <p className="results-count">
                            Showing <strong style={{ color: '#fff' }}>{filtered.length}</strong> of {products.length} products
                        </p>
                        {filtered.length === 0 ? (
                            <div className="text-center py-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                <div style={{ fontSize: '3rem', marginBottom: 12 }}><i className="fa-solid fa-magnifying-glass"></i></div>
                                <p>No products match your search.</p>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {filtered.map(product => (
                                    <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
                                        <div className="product-card">
                                            <div className="product-img-wrapper">
                                                <img src={product.image} alt={product.title} loading="lazy" />
                                            </div>
                                            <div className="product-body">
                                                <span className="product-category">{product.category}</span>
                                                <p className="product-title">{product.title}</p>
                                                <div className="product-price">${product.price}</div>
                                                <div className="product-rating">
                                                    <span style={{ color: '#f59e0b' }}>{renderStars(product.rating.rate)}</span>
                                                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>({product.rating.count})</span>
                                                </div>
                                                <Link to={`/products/${product.id}`} className="btn-primary-custom product-btn" style={{ justifyContent: 'center' }}>
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    )
}
