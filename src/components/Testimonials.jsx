import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Testimonials.css';

const Testimonials = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: 'Alexander Rothschild',
            role: 'CEO, Rothschild Capital',
            location: 'London, UK',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
            rating: 5,
            title: 'Exceptional Service Beyond Compare',
            quote: 'LuxeCars delivered an experience that exceeded all expectations. From the moment I inquired about the Bugatti Chiron to the day it arrived at my estate, every detail was handled with impeccable precision. This is not just car buying—this is art acquisition.',
            car: 'Bugatti Chiron Super Sport',
            carImage: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=300&q=80',
        },
        {
            id: 2,
            name: 'Victoria Chen',
            role: 'Founder, Chen Industries',
            location: 'Singapore',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
            rating: 5,
            title: 'A Partnership Built on Trust',
            quote: 'Having acquired three vehicles through LuxeCars over the past five years, I can confidently say they understand the discerning collector. Their expertise in sourcing rare Ferrari models is unmatched. They are not vendors—they are trusted advisors.',
            car: 'Ferrari SF90 Stradale',
            carImage: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=300&q=80',
        },
        {
            id: 3,
            name: 'Marcus Wellington III',
            role: 'Private Collector',
            location: 'Dubai, UAE',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
            rating: 5,
            title: 'The Gold Standard in Luxury',
            quote: 'My collection spans 47 vehicles across three continents. LuxeCars has been instrumental in acquiring my most prized possessions. Their global network and authentication process give me absolute confidence in every transaction.',
            car: 'Koenigsegg Jesko',
            carImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=300&q=80',
        },
    ];

    // Auto-rotate
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    const activeTestimonial = testimonials[activeIndex];

    return (
        <section id="testimonials" className="testimonials section">
            {/* Background */}
            <div className="testimonials__bg">
                <div className="testimonials__bg-pattern"></div>
                <div className="testimonials__bg-glow"></div>
            </div>

            <div className="container">
                {/* Header */}
                <div className="testimonials__header">
                    <span className="section-label">Client Stories</span>
                    <h2 className="testimonials__title">
                        Trusted by <span className="text-gradient">Elite</span> Collectors
                    </h2>
                    <p className="testimonials__subtitle">
                        Discover why the world's most discerning automotive enthusiasts choose LuxeCars
                    </p>
                </div>

                {/* Main Testimonial */}
                <div
                    ref={sectionRef}
                    className={`testimonials__main ${sectionVisible ? 'visible' : ''}`}
                >
                    <div className="testimonials__content" key={activeTestimonial.id}>
                        {/* Quote */}
                        <div className="testimonials__quote-wrapper">
                            <div className="testimonials__quote-icon">"</div>
                            <h3 className="testimonials__quote-title">{activeTestimonial.title}</h3>
                            <p className="testimonials__quote-text">{activeTestimonial.quote}</p>

                            {/* Rating */}
                            <div className="testimonials__rating">
                                {[...Array(activeTestimonial.rating)].map((_, i) => (
                                    <span key={i} className="testimonials__star">★</span>
                                ))}
                            </div>
                        </div>

                        {/* Author */}
                        <div className="testimonials__author">
                            <div className="testimonials__author-avatar">
                                <img src={activeTestimonial.avatar} alt={activeTestimonial.name} />
                            </div>
                            <div className="testimonials__author-info">
                                <span className="testimonials__author-name">{activeTestimonial.name}</span>
                                <span className="testimonials__author-role">{activeTestimonial.role}</span>
                                <span className="testimonials__author-location">📍 {activeTestimonial.location}</span>
                            </div>
                        </div>

                        {/* Car Badge */}
                        <div className="testimonials__car-badge">
                            <img src={activeTestimonial.carImage} alt={activeTestimonial.car} />
                            <span>Purchased: {activeTestimonial.car}</span>
                        </div>
                    </div>

                    {/* Navigation Dots */}
                    <div className="testimonials__nav">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                className={`testimonials__nav-dot ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            />
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="testimonials__stats">
                    <div className="testimonials__stat">
                        <span className="testimonials__stat-value">4.9</span>
                        <span className="testimonials__stat-label">Average Rating</span>
                    </div>
                    <div className="testimonials__stat">
                        <span className="testimonials__stat-value">15K+</span>
                        <span className="testimonials__stat-label">Happy Clients</span>
                    </div>
                    <div className="testimonials__stat">
                        <span className="testimonials__stat-value">98%</span>
                        <span className="testimonials__stat-label">Repeat Customers</span>
                    </div>
                    <div className="testimonials__stat">
                        <span className="testimonials__stat-value">25+</span>
                        <span className="testimonials__stat-label">Countries Served</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
