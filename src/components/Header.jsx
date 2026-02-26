import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../App';
import { Sun, Moon, Leaf, Menu, X } from 'lucide-react';

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/scan', label: 'Scan' },
        { to: '/fruits', label: 'Fruit Info' },
        { to: '/about', label: 'About' },
    ];

    return (
        <header className="header">
            <div className="container">
                <div className="header-inner">
                    <Link to="/" className="logo">
                        <div className="logo-icon">🍎</div>
                        Fruit<span>Sense</span> AI
                    </Link>

                    <nav className="nav">
                        {navLinks.map(link => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="header-actions">
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                        </button>
                        <Link to="/scan" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem' }}>
                            🔍 Scan Fruit
                        </Link>
                        <button
                            className="hamburger"
                            onClick={() => setMobileOpen(o => !o)}
                            aria-label="Toggle menu"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            <div className={`mobile-nav${mobileOpen ? ' open' : ''}`}>
                {navLinks.map(link => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                        onClick={() => setMobileOpen(false)}
                    >
                        {link.label}
                    </NavLink>
                ))}
                <Link
                    to="/scan"
                    className="btn btn-primary"
                    style={{ marginTop: 8 }}
                    onClick={() => setMobileOpen(false)}
                >
                    🔍 Scan Fruit Now
                </Link>
            </div>
        </header>
    );
}
