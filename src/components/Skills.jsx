import React, { useEffect, useState, useRef } from 'react';
import "../styles/Skills.css";

export default function Skills() {
    const skillsData = [
        { name: "Python (Pandas, NumPy, EDA)", level: 92 },
        { name: "SQL (PostgreSQL / MySQL)", level: 88 },
        { name: "Power BI & Tableau Dashboard Architecture", level: 90 },
        { name: "Machine Learning (Scikit-Learn Pipelines)", level: 85 },
        { name: "Predictive Analytics & Statistical Modeling", level: 87 },
        { name: "Advanced Excel (Power Query, Pivot Matrix)", level: 94 },
        { name: "HTML5 / CSS3 / JavaScript (ES6+)", level: 80 },
        { name: "Git / GitHub Architecture", level: 85 }
    ];

    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                }
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section id="skills" ref={sectionRef}>
            <h2 className="section-title">CORE <span>MATRIX</span></h2>
            <div className="skills-grid">
                {skillsData.map((skill, index) => (
                    <div key={index} className="skill-card glass-panel">
                        <div className="skill-info">
                            <span className="skill-name">{skill.name}</span>
                            <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: visible ? `${skill.level}%` : '0%' }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
