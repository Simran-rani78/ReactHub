import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const LANGUAGES = ['All', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C', 'Go', 'Rust', 'PHP', 'Swift', 'Kotlin']

const LANG_COLORS = {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
    Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Go: '#00ADD8',
    Rust: '#dea584', PHP: '#4F5D95', Swift: '#F05138', Kotlin: '#A97BFF',
}

export default function GitHub() {
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [language, setLanguage] = useState('All')
    const [inputVal, setInputVal] = useState('')

    const fetchRepos = useCallback(async (query, lang) => {
        setLoading(true)
        setError('')
        setRepos([])
        const q = query.trim() ? query.trim() : 'stars:>30000'
        const langFilter = lang !== 'All' ? `+language:${lang}` : ''
        const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}${encodeURIComponent(langFilter)}&sort=stars&order=desc&per_page=30`
        try {
            const res = await axios.get(url, {
                timeout: 10000,
                headers: { Accept: 'application/vnd.github.v3+json' }
            })
            setRepos(res.data.items || [])
        } catch (err) {
            if (err.response?.status === 403) {
                setError('GitHub API rate limit reached. Please wait a minute and try again.')
            } else {
                setError('Failed to load repositories. Please check your connection.')
            }
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchRepos(search, language)
    }, [language])

    const handleSearch = (e) => {
        e.preventDefault()
        setSearch(inputVal)
        fetchRepos(inputVal, language)
    }

    const formatNum = (n) => {
        if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
        return n
    }

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1><i className="fa-brands fa-github"></i> GitHub Trending</h1>
                    <p>Discover top starred repositories via the GitHub Search API</p>
                </div>
            </div>
            <div className="container github-container">
                <form className="products-filters" onSubmit={handleSearch}>
                    <input
                        type="text"
                        className="search-input"
                        placeholder='Search repositories (e.g. "react", "machine learning")...'
                        value={inputVal}
                        onChange={e => setInputVal(e.target.value)}
                        style={{ flex: 1, minWidth: 220 }}
                    />
                    <select
                        className="search-input"
                        value={language}
                        onChange={e => setLanguage(e.target.value)}
                        style={{ minWidth: 160 }}
                    >
                        {LANGUAGES.map(l => (
                            <option key={l} value={l}>{l === 'All' ? 'All Languages' : l}</option>
                        ))}
                    </select>
                    <button type="submit" className="btn-primary-custom" style={{ background: 'linear-gradient(135deg, #6e5494, #24292e)' }}>
                        <i className="fa-solid fa-magnifying-glass"></i> Search
                    </button>
                </form>

                {loading && (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading repositories...</p>
                    </div>
                )}

                {error && !loading && (
                    <div className="error-box">
                        <p style={{ marginBottom: 12 }}>
                            <i className="fa-solid fa-triangle-exclamation"></i> {error}
                        </p>
                        <button className="btn-primary-custom" onClick={() => fetchRepos(search, language)}>
                            <i className="fa-solid fa-rotate-right"></i> Retry
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <p className="results-count">
                            Showing <strong style={{ color: '#fff' }}>{repos.length}</strong> repositories
                            {search ? ` for "${search}"` : ' (most starred)'}
                        </p>
                        {repos.length === 0 ? (
                            <div className="text-center py-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                <div style={{ fontSize: '3rem', marginBottom: 12 }}><i className="fa-brands fa-github"></i></div>
                                <p>No repositories found. Try a different search.</p>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {repos.map(repo => (
                                    <div key={repo.id} className="col-md-6 col-lg-4">
                                        <div className="github-card">
                                            <div className="github-card-header">
                                                <img src={repo.owner.avatar_url} alt={repo.owner.login} className="github-avatar" />
                                                <div>
                                                    <p className="github-owner">{repo.owner.login}</p>
                                                    <p className="github-repo-name">{repo.name}</p>
                                                </div>
                                                {repo.language && (
                                                    <span
                                                        className="github-lang-badge"
                                                        style={{ '--lang-color': LANG_COLORS[repo.language] || '#aaa' }}
                                                    >
                                                        {repo.language}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="github-desc">
                                                {repo.description || 'No description provided.'}
                                            </p>
                                            <div className="github-stats">
                                                <span><i className="fa-solid fa-star"></i> {formatNum(repo.stargazers_count)}</span>
                                                <span><i className="fa-solid fa-code-fork"></i> {formatNum(repo.forks_count)}</span>
                                                <span><i className="fa-solid fa-eye"></i> {formatNum(repo.watchers_count)}</span>
                                            </div>
                                            <a
                                                href={repo.html_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary-custom"
                                                style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #6e5494, #24292e)', marginTop: 12 }}
                                            >
                                                <i className="fa-brands fa-github"></i> View on GitHub
                                            </a>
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
