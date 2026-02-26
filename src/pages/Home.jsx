import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <>
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="hero-badge">
                                <i className="fa-solid fa-rocket"></i> React SPA Project
                            </div>
                            <h1 className="hero-title">
                                <span className="gradient-text">Live API</span><br />
                                Integration Hub
                            </h1>
                            <p className="hero-description">
                                A modern Single Page Application built with React Router, integrating
                                four powerful live APIs — Weather, E-Commerce Products, Food Recipes, and GitHub Trending.
                            </p>
                            <div className="hero-actions">
                                <Link to="/weather" className="btn-primary-custom">
                                    <i className="fa-solid fa-cloud-sun"></i> Try Weather
                                </Link>
                                <Link to="/github" className="btn-outline-custom">
                                    <i className="fa-brands fa-github"></i> GitHub Trending
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-6 d-none d-lg-block">
                            <div className="hero-visual">
                                <div className="hero-stat-card">
                                    <div className="hero-stat-icon"><i className="fa-solid fa-cloud-sun"></i></div>
                                    <div className="hero-stat-num">200+</div>
                                    <div className="hero-stat-label">Cities Supported</div>
                                </div>
                                <div className="hero-stat-card">
                                    <div className="hero-stat-icon"><i className="fa-solid fa-bag-shopping"></i></div>
                                    <div className="hero-stat-num">20</div>
                                    <div className="hero-stat-label">Products Available</div>
                                </div>
                                <div className="hero-stat-card">
                                    <div className="hero-stat-icon"><i className="fa-solid fa-utensils"></i></div>
                                    <div className="hero-stat-num">250+</div>
                                    <div className="hero-stat-label">Recipes in DB</div>
                                </div>
                                <div className="hero-stat-card">
                                    <div className="hero-stat-icon"><i className="fa-brands fa-github"></i></div>
                                    <div className="hero-stat-num">100M+</div>
                                    <div className="hero-stat-label">Repositories</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="api-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title">Integrated APIs</h2>
                        <p className="section-subtitle">Four live APIs powering this application</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-3">
                            <div className="api-card" style={{ '--card-gradient': 'linear-gradient(135deg, #4cc9f0, #6c63ff)' }}>
                                <span className="api-icon"><i className="fa-solid fa-cloud-sun"></i></span>
                                <h3>Weather API</h3>
                                <p>Real-time weather data powered by OpenWeather API.</p>
                                <ul className="api-features">
                                    <li>Search any city worldwide</li>
                                    <li>Temperature &amp; feels like</li>
                                    <li>Humidity &amp; wind speed</li>
                                </ul>
                                <Link to="/weather" className="btn-primary-custom" style={{ background: 'linear-gradient(135deg, #4cc9f0, #6c63ff)' }}>
                                    Open Weather →
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="api-card" style={{ '--card-gradient': 'linear-gradient(135deg, #6c63ff, #f72585)' }}>
                                <span className="api-icon"><i className="fa-solid fa-bag-shopping"></i></span>
                                <h3>FakeStore API</h3>
                                <p>E-commerce product catalog across categories.</p>
                                <ul className="api-features">
                                    <li>Browse product catalog</li>
                                    <li>Search &amp; filter by category</li>
                                    <li>Ratings &amp; reviews</li>
                                </ul>
                                <Link to="/products" className="btn-primary-custom">
                                    Shop Now →
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="api-card" style={{ '--card-gradient': 'linear-gradient(135deg, #f72585, #f59e0b)' }}>
                                <span className="api-icon"><i className="fa-solid fa-utensils"></i></span>
                                <h3>TheMealDB API</h3>
                                <p>A massive database of meals from around the world.</p>
                                <ul className="api-features">
                                    <li>Search thousands of recipes</li>
                                    <li>Detailed ingredient lists</li>
                                    <li>Full cooking instructions</li>
                                </ul>
                                <Link to="/recipes" className="btn-primary-custom" style={{ background: 'linear-gradient(135deg, #f72585, #f59e0b)' }}>
                                    Find Recipes →
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="api-card" style={{ '--card-gradient': 'linear-gradient(135deg, #6e5494, #24292e)' }}>
                                <span className="api-icon"><i className="fa-brands fa-github"></i></span>
                                <h3>GitHub API</h3>
                                <p>Discover top starred repositories on GitHub.</p>
                                <ul className="api-features">
                                    <li>Search any repository</li>
                                    <li>Filter by language</li>
                                    <li>Stars, forks &amp; watchers</li>
                                </ul>
                                <Link to="/github" className="btn-primary-custom" style={{ background: 'linear-gradient(135deg, #6e5494, #24292e)' }}>
                                    Explore →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="container text-center">
                    <h2 className="section-title mb-4">Tech Stack</h2>
                    <div className="d-flex flex-wrap justify-content-center gap-3">
                        {[
                            { icon: 'fa-brands fa-react', label: 'React 18' },
                            { icon: 'fa-solid fa-route', label: 'React Router v6' },
                            { icon: 'fa-solid fa-satellite-dish', label: 'Axios' },
                            { icon: 'fa-brands fa-bootstrap', label: 'Bootstrap 5' },
                            { icon: 'fa-solid fa-bolt', label: 'Vite' },
                            { icon: 'fa-solid fa-globe', label: 'REST APIs' },
                        ].map(t => (
                            <span key={t.label} className="tech-badge">
                                <i className={t.icon}></i> {t.label}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
