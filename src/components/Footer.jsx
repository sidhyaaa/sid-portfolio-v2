import React from 'react';
import "../styles/Footer.css";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer-container">
            <div className="footer-divider"></div>

            <div className="footer-content">
                <p className="copyright">
                    &copy; 2026 SIDDHARTH DUBEY // ALL SYSTEMS OPERATIONAL
                </p>

                <button
                    className="top-scroll-btn"
                    onClick={scrollToTop}
                >
                    RETURN_TO_ORIGIN <span className="arrow">▲</span>
                </button>
            </div>
        </footer>
    );
}