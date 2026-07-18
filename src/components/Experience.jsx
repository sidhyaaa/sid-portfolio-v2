import React from 'react';
import "../styles/Experience.css";

export default function Experience() {
    const experiences = [
        {
            role: "Virtual Data Analyst",
            company: "Deloitte Data Analytics Simulation",
            details: "Executed continuous validation processing maps on dynamic industrial data targets to isolate operational tracking logs and engineered real-time dashboard structures using Tableau."
        },
        {
            role: "Strategic Optimization Consultant",
            company: "Tata Group Data Analytics Simulation",
            details: "Synthesized executive business parameters into comprehensive Key Performance Indicators, designing multi-tier visual frameworks inside Power BI to parse operational metrics directly."
        }
    ];

    return (
        <section id="experience">
            <h2 className="section-title">SIMULATED <span>LOGS</span></h2>
            <div className="exp-timeline">
                {experiences.map((exp, idx) => (
                    <div key={idx} className="exp-card glass-panel">
                        <div className="exp-meta">
                            <span className="exp-role">{exp.role}</span>
                            <span className="exp-company">{exp.company}</span>
                        </div>
                        <p className="exp-details">{exp.details}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}