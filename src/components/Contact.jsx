import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Contact.css';

const Contact = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        interest: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', interest: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const contactInfo = [
        {
            icon: '◈',
            title: 'Visit Our Showroom',
            lines: ['888 Luxury Boulevard', 'Beverly Hills, CA 90210'],
        },
        {
            icon: '◇',
            title: 'Contact Us',
            lines: ['+1 (888) 555-LUXE', 'concierge@luxemotors.com'],
        },
        {
            icon: '○',
            title: 'Business Hours',
            lines: ['Mon - Sat: 9:00 AM - 7:00 PM', 'Sunday: By Appointment'],
        },
    ];

    return (
        <section id="contact" className="contact section">
            {/* Background Elements */}
            <div className="contact__bg">
                <div className="contact__glow contact__glow--1"></div>
                <div className="contact__glow contact__glow--2"></div>
            </div>

            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">
                        Begin Your <span className="text-gradient">Journey</span>
                    </h2>
                    <p className="section-subtitle">
                        Ready to experience automotive excellence? Our dedicated concierge team
                        is here to assist you every step of the way.
                    </p>
                </div>

                {/* Contact Grid */}
                <div
                    ref={sectionRef}
                    className={`contact__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {/* Info Side */}
                    <div className="contact__info">
                        <div className="contact__info-cards">
                            {contactInfo.map((info, index) => (
                                <div
                                    key={index}
                                    className="contact__info-card"
                                    style={{ transitionDelay: `${index * 0.1}s` }}
                                >
                                    <div className="contact__info-icon">{info.icon}</div>
                                    <div className="contact__info-content">
                                        <h4 className="contact__info-title">{info.title}</h4>
                                        {info.lines.map((line, i) => (
                                            <p key={i} className="contact__info-line">{line}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="contact__social">
                            <span className="contact__social-label">Follow Us</span>
                            <div className="contact__social-links">
                                <a href="#" className="contact__social-link" aria-label="Instagram">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                <a href="#" className="contact__social-link" aria-label="Twitter">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                                <a href="#" className="contact__social-link" aria-label="LinkedIn">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>
                                <a href="#" className="contact__social-link" aria-label="YouTube">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="contact__form-wrapper">
                        <form className="contact__form" onSubmit={handleSubmit}>
                            <h3 className="contact__form-title">Send Us a Message</h3>

                            <div className="contact__form-row">
                                <div className="contact__form-group">
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        className="contact__input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                    />
                                    <label htmlFor="name" className="contact__label">Full Name</label>
                                </div>
                                <div className="contact__form-group">
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        className="contact__input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                    />
                                    <label htmlFor="email" className="contact__label">Email Address</label>
                                </div>
                            </div>

                            <div className="contact__form-row">
                                <div className="contact__form-group">
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        className="contact__input"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder=" "
                                    />
                                    <label htmlFor="phone" className="contact__label">Phone Number</label>
                                </div>
                                <div className="contact__form-group">
                                    <select
                                        name="interest"
                                        id="interest"
                                        className="contact__input contact__select"
                                        value={formData.interest}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Interest</option>
                                        <option value="purchase">Vehicle Purchase</option>
                                        <option value="test-drive">Schedule Test Drive</option>
                                        <option value="trade-in">Trade-In Inquiry</option>
                                        <option value="financing">Financing Options</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="contact__form-group contact__form-group--full">
                                <textarea
                                    name="message"
                                    id="message"
                                    className="contact__input contact__textarea"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                    placeholder=" "
                                ></textarea>
                                <label htmlFor="message" className="contact__label">Your Message</label>
                            </div>

                            <button
                                type="submit"
                                className={`btn btn-primary contact__submit ${isSubmitting ? 'loading' : ''}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <span className="contact__submit-loading">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                        </svg>
                                    </>
                                )}
                            </button>

                            {/* Success Message */}
                            {isSubmitted && (
                                <div className="contact__success">
                                    <span className="contact__success-icon">✓</span>
                                    <span>Thank you! We'll be in touch within 24 hours.</span>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
