import React from "react";
import "../styles/About.css";

export default function About() {
    return (
        <section id="about">
            <h2 className="section-title">
                CORE <span>PROFILE</span>
            </h2>

            <div className="about-grid">
                <div className="about-card glass-panel">
                    <h3>ARCHITECTURAL SUMMARY</h3>

                    <p className="profile-p">
                        Business-driven Data Analyst & AI/ML Specialist pursuing an
                        M.Com with advanced technical expertise certified by
                        Intellipaat in collaboration with IIT Roorkee.

                        Expert in Data Analytics, Machine Learning, SQL, Python,
                        Power BI, and Business Intelligence with a strong focus on
                        solving real-world business problems through data-driven
                        solutions.

                        Experienced in developing Machine Learning models,
                        performing data analysis, creating interactive dashboards,
                        and working on industry-based virtual internships from
                        Deloitte and Tata Group.
                    </p>

                    <div className="stats-container">
                        <div className="stat-box">
                            <span className="stat-num">88%</span>
                            <span className="stat-label">
                                ML Model Accuracy
                            </span>
                        </div>

                        <div className="stat-box">
                            <span className="stat-num">&lt;12%</span>
                            <span className="stat-label">
                                Target Demand MAPE
                            </span>
                        </div>

                        <div className="stat-box">
                            <span className="stat-num">8K+</span>
                            <span className="stat-label">
                                Data Points Analyzed
                            </span>
                        </div>
                    </div>
                </div>

                <div className="timeline-card glass-panel">
                    <h3>ACADEMIC JOURNEY</h3>

                    <div className="timeline-container">
                        <div className="timeline-item">
                            <div className="timeline-marker"></div>

                            <div className="timeline-content">
                                <h4>Master of Commerce (M.Com.)</h4>

                                <p className="timeline-institution">
                                    Pursuing
                                </p>

                                <p className="timeline-details">
                                    Quantitative Business Analysis,
                                    Corporate Finance and Business Economics.
                                </p>
                            </div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-marker"></div>

                            <div className="timeline-content">
                                <h4>Bachelor of Commerce (Honours)</h4>

                                <p className="timeline-institution">
                                    Graduated • 2024
                                </p>

                                <p className="timeline-details">
                                    Business Statistics,
                                    Financial Accounting,
                                    Economics and Business Management.
                                </p>
                            </div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-marker"></div>

                            <div className="timeline-content">
                                <h4>Professional Certification</h4>

                                <p className="timeline-institution">
                                    Intellipaat × IIT Roorkee
                                </p>

                                <p className="timeline-details">
                                    Advanced Data Analytics,
                                    Artificial Intelligence,
                                    Machine Learning,
                                    Python,
                                    SQL and Power BI.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}