import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container">
      {loading && (
        <div className={`loader-screen ${progress === 100 ? 'fade-out' : ''}`}>
          <div className="loader-logo">SID.EXE</div>
          <div className="loader-bar-container">
            <div className="loader-bar" style={{ width: `${Math.min(progress, 100)}%` }}></div>
          </div>
          <div className="loader-text">{Math.min(progress, 100)}% LOADING_DATA</div>
        </div>
      )}

      <div className="cursor-glow" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}></div>
      <div className="aurora-layer">
        <div className="blob one"></div>
        <div className="blob two"></div>
      </div>

      {!loading && (
        <>
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;