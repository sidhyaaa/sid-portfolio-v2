import React, { useEffect, useState } from 'react';
import "../styles/Hero.css";

export default function Hero() {
    const words = ["DATA ANALYST", "AI / ML SPECIALIST", "PREDICTIVE MODELER"];
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Typing logic
    useEffect(() => {
        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 1500);
            return;
        }
        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }
        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 40 : 100);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse]);

    // Cursor blink
    useEffect(() => {
        const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    return (
        <section id="home" className="hero-section">
            <div className="hero-content">
                <h4 className="hero-subtitle">QUANTITATIVE BUSINESS ANALYSIS</h4>
                <h1 className="hero-title">
                    SIDDHARTH <span className="shimmer-name">DUBEY</span>
                </h1>
                <h2 className="hero-typing">
                    I AM A <span className="typed-text">{words[index].substring(0, subIndex)}</span>
                    <span className={`cursor ${blink ? 'visible' : ''}`}>|</span>
                </h2>
                <p className="hero-desc">
                    Bridging the gap between complex financial metrics and advanced analytics.
                    Expert in building scalable Machine Learning pipelines and enterprise-grade BI architectures.
                </p>
                <div className="hero-buttons">
                    <a href="#contact" className="btn btn-primary">INITIALIZE CONTACT</a>
                    <a href="#projects" className="btn btn-secondary">VIEW PIPELINES</a>
                </div>
            </div>

            <div className="hero-graphic">
                <div className="ring-container">
                    <div className="ring outer-ring"></div>
                    <div className="ring middle-ring"></div>
                    <div className="ring inner-ring"></div>
                    <div className="profile-fallback">
                        <span className="profile-initials">SD</span>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </div>
        </section>
    );
}