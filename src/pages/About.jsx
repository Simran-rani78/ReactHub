export default function About() {
    const technologies = [
        { icon: 'fa-brands fa-react', name: 'React 18', desc: 'UI Library' },
        { icon: 'fa-solid fa-route', name: 'React Router v6', desc: 'Client Routing' },
        { icon: 'fa-solid fa-satellite-dish', name: 'Axios', desc: 'HTTP Client' },
        { icon: 'fa-brands fa-bootstrap', name: 'Bootstrap 5', desc: 'CSS Framework' },
        { icon: 'fa-solid fa-bolt', name: 'Vite', desc: 'Build Tool' },
        { icon: 'fa-solid fa-cloud-sun', name: 'OpenWeather', desc: 'Weather API' },
        { icon: 'fa-solid fa-bag-shopping', name: 'FakeStore', desc: 'Products API' },
        { icon: 'fa-solid fa-utensils', name: 'TheMealDB', desc: 'Recipes API' },
        { icon: 'fa-brands fa-github', name: 'GitHub API', desc: 'Trending Repos' },
    ]

    const features = [
        { icon: 'fa-solid fa-route', title: 'Single Page Application', desc: 'React Router enables seamless navigation without full page reloads.' },
        { icon: 'fa-solid fa-satellite-dish', title: 'Live API Integration', desc: 'Four real external APIs provide dynamic, up-to-date data.' },
        { icon: 'fa-solid fa-magnifying-glass', title: 'Search & Filter', desc: 'Products and recipes can be searched and filtered interactively.' },
        { icon: 'fa-solid fa-mobile-screen', title: 'Fully Responsive', desc: 'Bootstrap 5 grid ensures the app looks great on all screen sizes.' },
        { icon: 'fa-solid fa-triangle-exclamation', title: 'Error Handling', desc: 'All API calls include graceful error states and user feedback.' },
        { icon: 'fa-solid fa-circle-check', title: 'Form Validation', desc: 'Contact form includes client-side validation with helpful messages.' },
    ]

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1>About This Project</h1>
                    <p>A React application built as part of a university assignment</p>
                </div>
            </div>
            <section className="about-section">
                <div className="container">
                    <div className="row g-5 align-items-start mb-5">
                        <div className="col-lg-7">
                            <h2 className="section-title"><i className="fa-solid fa-bullseye"></i> Project Overview</h2>
                            <p className="section-subtitle">What this application demonstrates</p>
                            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: 20 }}>
                                This project is a <strong style={{ color: '#fff' }}>React Single Page Application (SPA)</strong> developed
                                to demonstrate modern frontend development practices. It showcases component-based architecture,
                                client-side routing, state management with hooks, and real-world API consumption.
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                                The application integrates four live public APIs to provide real-time weather data,
                                an e-commerce product catalog, a global recipe database, and GitHub trending repositories —
                                all without any page reloads thanks to React Router's client-side navigation.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card">
                                <h5 style={{ fontWeight: 700, marginBottom: 16 }}><i className="fa-solid fa-clipboard-list"></i> Project Info</h5>
                                {[
                                    { label: 'Framework', value: 'React 18 + Vite' },
                                    { label: 'Routing', value: 'React Router v6' },
                                    { label: 'Styling', value: 'Bootstrap 5 + Custom CSS' },
                                    { label: 'HTTP Client', value: 'Axios' },
                                    { label: 'APIs Used', value: '4 (Weather, Products, Recipes, GitHub)' },
                                    { label: 'Type', value: 'Single Page Application' },
                                ].map(item => (
                                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                                        <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{item.label}</span>
                                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <h2 className="section-title"><i className="fa-solid fa-screwdriver-wrench"></i> Technologies Used</h2>
                    <p className="section-subtitle">Libraries, frameworks, and APIs powering this application</p>
                    <div className="tech-grid mb-5">
                        {technologies.map(tech => (
                            <div key={tech.name} className="tech-item">
                                <div className="tech-icon"><i className={tech.icon}></i></div>
                                <div className="tech-name">{tech.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{tech.desc}</div>
                            </div>
                        ))}
                    </div>
                    <h2 className="section-title"><i className="fa-solid fa-star"></i> Key Features</h2>
                    <p className="section-subtitle">What makes this application stand out</p>
                    <div className="row g-3">
                        {features.map(f => (
                            <div key={f.title} className="col-md-6">
                                <div className="feature-item">
                                    <span className="feature-icon"><i className={f.icon}></i></span>
                                    <div>
                                        <strong>{f.title}</strong>
                                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: 4, marginBottom: 0 }}>{f.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
