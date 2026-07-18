import React from 'react';
import "../styles/Projects.css";

export default function Projects() {
    const projects = [
        {
            title: "Customer Churn Prediction System",
            tech: "Python, Scikit-Learn, SQL, Power BI",
            desc: "Engineered a predictive AI/ML classification pipeline tracking high-risk consumer variables to capture churn parameters with 88% accuracy. Integrated multi-view Power BI dashboards optimized for predictive retention deployment."
        },
        {
            title: "Netflix Content Strategy Analysis",
            tech: "Python, Pandas, NumPy, Seaborn, Jupyter",
            desc: "Evaluated global processing distribution across 8,000+ catalog titles. Uncovered optimized seasonal distribution configurations and regional categorical performance variations to drive operational intelligence models[cite: 1]."
        },
        {
            title: "Retail Multi-Store Demand System",
            tech: "Python, Advanced Statistical Regression",
            desc: "Developed a granular time-series demand estimation pipeline incorporating rolling moving calculations to scale multi-location distribution configurations while containing MAPE under 12%[cite: 1]."
        }
    ];

    return (
        <section id="projects">
            <h2 className="section-title">DEPLOYED <span>PIPELINES</span></h2>
            <div className="projects-grid">
                {projects.map((proj, idx) => (
                    <div key={idx} className="project-card glass-panel">
                        <div className="project-glow"></div>
                        <div className="project-header">
                            <div className="project-icon">📂</div>
                            <span className="project-tech">{proj.tech}</span>
                        </div>
                        <h3 className="project-title">{proj.title}</h3>
                        <p className="project-desc">{proj.desc}</p>
                        <div className="project-actions">
                            <button className="proj-btn link-btn">RUN ANALYSIS</button>
                            <button className="proj-btn code-btn">SRC_CODE</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}