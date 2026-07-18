import React, { useState, useEffect } from 'react';
import "../styles/Navbar.css";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
            const scrollPosition = window.scrollY + 150;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-logo">SIDDHARTH<span>.DUBEY</span></div>

            <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                {navItems.map((item) => (
                    <a
                        key={item}
                        href={`#${item}`}
                        className={`nav-item ${activeSection === item ? 'active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        {item.toUpperCase()}
                    </a>
                ))}
            </div>

            <div className={`hamburger ${menuOpen ? 'toggle' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
                <div className="line1"></div>
                <div className="line2"></div>
                <div className="line3"></div>
            </div>
        </nav>
    );
}