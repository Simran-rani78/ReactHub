import { useState, useRef, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const API_LINKS = [
    { to: '/weather', icon: 'fa-solid fa-cloud-sun', label: 'Weather' },
    { to: '/products', icon: 'fa-solid fa-bag-shopping', label: 'Products' },
    { to: '/recipes', icon: 'fa-solid fa-utensils', label: 'Recipes' },
    { to: '/github', icon: 'fa-brands fa-github', label: 'GitHub' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    const handleNavClick = (to) => {
        setOpen(false)
        navigate(to)
    }

    return (
        <nav className="navbar navbar-expand-lg custom-navbar">
            <div className="container">
                <NavLink to="/" className="navbar-brand">
                    <span className="navbar-brand-text"><i className="fa-solid fa-bolt"></i> ReactHub</span>
                </NavLink>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNav"
                    aria-controls="mainNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="mainNav">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-1">
                        <li className="nav-item">
                            <NavLink to="/" end className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
                                <i className="fa-solid fa-house"></i> Home
                            </NavLink>
                        </li>
                        <li className="nav-item nav-dropdown-wrapper" ref={dropdownRef}>
                            <button
                                className={`nav-link nav-link-custom nav-dropdown-btn ${open ? 'active' : ''}`}
                                onClick={() => setOpen(o => !o)}
                            >
                                <i className="fa-solid fa-layer-group"></i> APIs
                                <i className={`fa-solid fa-chevron-down nav-chevron ${open ? 'rotated' : ''}`}></i>
                            </button>
                            {open && (
                                <div className="nav-dropdown-menu">
                                    {API_LINKS.map(link => (
                                        <button
                                            key={link.to}
                                            className="nav-dropdown-item"
                                            onClick={() => handleNavClick(link.to)}
                                        >
                                            <i className={link.icon}></i> {link.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </li>
                        <li className="nav-item">
                            <NavLink to="/about" className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
                                <i className="fa-solid fa-circle-info"></i> About
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/contact" className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
                                <i className="fa-solid fa-envelope"></i> Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
