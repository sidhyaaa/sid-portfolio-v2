import React from "react";
import "../styles/Contact.css";

export default function Contact() {
    return (
        <section id="contact">
            <h2 className="section-title">
                INITIALIZE <span>INTERFACE</span>
            </h2>

            <div className="contact-grid">
                <form
                    className="contact-form glass-panel"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="form-group">
                        <label>SENDER IDENTITY</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>EMAIL ADDRESS</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>MESSAGE</label>
                        <textarea
                            rows="5"
                            placeholder="Write your message..."
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary submit-btn"
                    >
                        SEND MESSAGE
                    </button>
                </form>

                <div className="contact-info-panel glass-panel">
                    <div className="info-block">
                        <h4>EMAIL</h4>
                        <p>siddharth88630@gmail.com</p>
                    </div>

                    <div className="info-block">
                        <h4>PHONE</h4>
                        <p>+91 9058652593</p>
                    </div>

                    <div className="info-block">
                        <h4>LOCATION</h4>
                        <p>Bareilly, Uttar Pradesh, India</p>
                    </div>

                    <div className="info-block">
                        <h4>CONNECT</h4>

                        <div className="social-links-grid">
                            <a
                                href="https://linkedin.com/in/siddharth-dubey-6a9a9b421"
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn
                            </a>

                            <a
                                href="https://github.com/siddharthdubey"
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}