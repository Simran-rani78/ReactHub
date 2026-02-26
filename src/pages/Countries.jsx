import { useState, useEffect } from 'react'
import axios from 'axios'

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania']
const API_URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,languages,currencies,area,continents,cca2'

export default function Countries() {
    const [countries, setCountries] = useState([])
    const [filtered, setFiltered] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [region, setRegion] = useState('All')
    const [selected, setSelected] = useState(null)

    const fetchCountries = async () => {
        setLoading(true)
        setError('')
        try {
            const res = await axios.get(API_URL, { timeout: 15000 })
            if (!Array.isArray(res.data)) throw new Error('Invalid response')
            const sorted = [...res.data].sort((a, b) => a.name.common.localeCompare(b.name.common))
            setCountries(sorted)
            setFiltered(sorted)
        } catch (err) {
            setError('Failed to load countries. Please check your connection and try again.')
            console.error('Countries fetch error:', err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCountries()
    }, [])

    useEffect(() => {
        let result = [...countries]
        if (region !== 'All') {
            result = result.filter(c => c.region === region)
        }
        if (search.trim()) {
            const q = search.toLowerCase()
            result = result.filter(c => c.name.common.toLowerCase().includes(q))
        }
        setFiltered(result)
    }, [search, region, countries])

    const formatPop = (n) => {
        if (!n) return 'N/A'
        if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B'
        if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
        if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K'
        return n.toString()
    }

    const formatArea = (n) => n ? n.toLocaleString() + ' km²' : 'N/A'
    const getLanguages = (c) => c.languages ? Object.values(c.languages).join(', ') : 'N/A'
    const getCurrencies = (c) => c.currencies ? Object.values(c.currencies).map(x => x.name).join(', ') : 'N/A'

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1><i className="fa-solid fa-earth-americas"></i> Countries</h1>
                    <p>Explore data on 250+ countries via the REST Countries API</p>
                </div>
            </div>

            <div className="container countries-container">
                <div className="products-filters">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search countries..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ flex: 1, minWidth: 200 }}
                    />
                    <select
                        className="search-input"
                        value={region}
                        onChange={e => setRegion(e.target.value)}
                        style={{ minWidth: 160 }}
                    >
                        {REGIONS.map(r => (
                            <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>
                        ))}
                    </select>
                </div>

                {loading && (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading countries...</p>
                    </div>
                )}

                {error && !loading && (
                    <div className="error-box">
                        <p style={{ marginBottom: 12 }}>
                            <i className="fa-solid fa-triangle-exclamation"></i> {error}
                        </p>
                        <button className="btn-primary-custom" onClick={fetchCountries}>
                            <i className="fa-solid fa-rotate-right"></i> Retry
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <p className="results-count">
                            Showing <strong style={{ color: '#fff' }}>{filtered.length}</strong> of {countries.length} countries
                        </p>
                        {filtered.length === 0 ? (
                            <div className="text-center py-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                <div style={{ fontSize: '3rem', marginBottom: 12 }}>
                                    <i className="fa-solid fa-magnifying-glass"></i>
                                </div>
                                <p>No countries match your search.</p>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {filtered.map(country => (
                                    <div key={country.cca2} className="col-sm-6 col-md-4 col-lg-3">
                                        <div className="country-card" onClick={() => setSelected(country)}>
                                            <div className="country-flag-wrapper">
                                                <img
                                                    src={country.flags?.svg || country.flags?.png || ''}
                                                    alt={country.flags?.alt || country.name.common}
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="country-body">
                                                <p className="country-name">{country.name.common}</p>
                                                <span className="country-region">{country.region || 'Unknown'}</span>
                                                <div className="country-stats">
                                                    <div className="country-stat-item">
                                                        <i className="fa-solid fa-people-group"></i> {formatPop(country.population)}
                                                    </div>
                                                    <div className="country-stat-item">
                                                        <i className="fa-solid fa-location-dot"></i> {country.capital?.[0] || 'N/A'}
                                                    </div>
                                                </div>
                                                <button
                                                    className="btn-primary-custom mt-2"
                                                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem', background: 'linear-gradient(135deg, #4cc9f0, #6c63ff)' }}
                                                    onClick={e => { e.stopPropagation(); setSelected(country) }}
                                                >
                                                    <i className="fa-solid fa-circle-info"></i> Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {selected && (
                <div className="recipe-modal-overlay" onClick={() => setSelected(null)}>
                    <div className="recipe-modal" onClick={e => e.stopPropagation()}>
                        <div className="country-modal-header">
                            <img
                                src={selected.flags?.svg || selected.flags?.png || ''}
                                alt={selected.name.common}
                            />
                            <button className="recipe-modal-close" onClick={() => setSelected(null)}>
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div className="recipe-modal-body">
                            <h2 className="recipe-modal-title">{selected.name.common}</h2>
                            {selected.name.official !== selected.name.common && (
                                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginBottom: 16 }}>
                                    {selected.name.official}
                                </p>
                            )}
                            <div className="recipe-meta" style={{ marginBottom: 24 }}>
                                <span className="country-region">{selected.region}</span>
                                {selected.subregion && (
                                    <span className="tech-badge">{selected.subregion}</span>
                                )}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                                {[
                                    { label: 'Capital', value: selected.capital?.join(', ') || 'N/A', icon: 'fa-solid fa-city' },
                                    { label: 'Population', value: selected.population?.toLocaleString() || 'N/A', icon: 'fa-solid fa-people-group' },
                                    { label: 'Area', value: formatArea(selected.area), icon: 'fa-solid fa-map' },
                                    { label: 'Continent', value: selected.continents?.[0] || 'N/A', icon: 'fa-solid fa-globe' },
                                    { label: 'Languages', value: getLanguages(selected), icon: 'fa-solid fa-language' },
                                    { label: 'Currencies', value: getCurrencies(selected), icon: 'fa-solid fa-coins' },
                                ].map(item => (
                                    <div key={item.label} className="country-detail-item">
                                        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', marginBottom: 4 }}>
                                            <i className={item.icon}></i> {item.label}
                                        </div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
