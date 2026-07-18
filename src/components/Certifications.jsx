import React from "react";
import "../styles/Certifications.css";

const certifications = [
    {
        title: "Advanced Data Analytics & AI/ML",
        issuer: "Intellipaat in collaboration with IIT Roorkee",
        year: "2025",
        description:
            "Comprehensive training in Data Analytics, Machine Learning, Python, SQL, Power BI and Artificial Intelligence."
    },
    {
        title: "Deloitte Data Analytics Job Simulation",
        issuer: "Forage",
        year: "2025",
        description:
            "Completed practical data analysis tasks, dashboard creation and business insights using real-world scenarios."
    },
    {
        title: "Tata Group Data Visualization",
        issuer: "Forage",
        year: "2025",
        description:
            "Created executive dashboards and presented business insights using visualization techniques."
    },
    {
        title: "Python for Data Science",
        issuer: "Professional Certification",
        year: "2025",
        description:
            "Worked with NumPy, Pandas, Matplotlib, data preprocessing and automation."
    },
    {
        title: "SQL & Database Management",
        issuer: "Professional Certification",
        year: "2025",
        description:
            "Designed relational databases, wrote optimized SQL queries and performed data analysis."
    }
];

export default function Certifications() {
    return (
        <section id="certifications" className="certifications-section">
            <h2 className="section-title">
                My <span>Certifications</span>
            </h2>

            <div className="certifications-grid">
                {certifications.map((cert, index) => (
                    <div className="cert-card" key={index}>
                        <div className="cert-number">
                            {String(index + 1).padStart(2, "0")}
                        </div>

                        <h3>{cert.title}</h3>

                        <h4>{cert.issuer}</h4>

                        <span className="cert-year">{cert.year}</span>

                        <p>{cert.description}</p>

                        <button className="verify-btn">
                            Verify Certificate
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}