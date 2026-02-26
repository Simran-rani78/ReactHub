import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetail() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        window.scrollTo(0, 0)
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
                setProduct(res.data)
            } catch {
                setError('Product not found or failed to load.')
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()
    }, [id])

    const renderStars = (rate) => '★'.repeat(Math.round(rate)) + '☆'.repeat(5 - Math.round(rate))

    return (
        <div style={{ paddingTop: 30 }}>
            <div className="container">
                <Link to="/products" className="btn-outline-custom mb-4" style={{ display: 'inline-flex' }}>
                    <i className="fa-solid fa-arrow-left"></i> Back to Products
                </Link>
            </div>
            {loading && (
                <div className="loading-container">
                    <div className="spinner" />
                    <p>Loading product...</p>
                </div>
            )}
            {error && (
                <div className="container">
                    <div className="error-box"><i className="fa-solid fa-triangle-exclamation"></i> {error}</div>
                </div>
            )}
            {product && !loading && (
                <div className="product-detail-container fade-in">
                    <div className="row g-5 align-items-start">
                        <div className="col-md-5">
                            <div className="product-detail-img-box">
                                <img src={product.image} alt={product.title} />
                            </div>
                        </div>
                        <div className="col-md-7">
                            <span className="product-category" style={{ marginBottom: 16, display: 'inline-block' }}>{product.category}</span>
                            <h1 className="product-detail-title">{product.title}</h1>
                            <div className="product-detail-price">${product.price}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                                <span style={{ color: '#f59e0b', fontSize: '1.2rem' }}>{renderStars(product.rating.rate)}</span>
                                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                                    {product.rating.rate} / 5 ({product.rating.count} reviews)
                                </span>
                            </div>
                            <p className="product-detail-desc">{product.description}</p>
                            <div className="d-flex gap-3 flex-wrap">
                                <button
                                    className="btn-primary-custom"
                                    onClick={() => alert('Added to cart! (Demo only)')}
                                >
                                    <i className="fa-solid fa-cart-shopping"></i> Add to Cart
                                </button>
                                <Link to="/products" className="btn-outline-custom">
                                    Continue Shopping
                                </Link>
                            </div>
                            <div className="glass-card mt-4">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                    {[
                                        { label: 'Category', value: product.category },
                                        { label: 'Rating', value: `${product.rating.rate}/5` },
                                        { label: 'Reviews', value: product.rating.count },
                                        { label: 'Price', value: `$${product.price}` },
                                    ].map(item => (
                                        <div key={item.label}>
                                            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{item.label}</div>
                                            <div style={{ fontWeight: 600, marginTop: 2 }}>{item.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
