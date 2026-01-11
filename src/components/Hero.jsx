import { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsLoaded(true), 100);
    }, []);

    return (
        <section id="home" className={`hero ${isLoaded ? 'loaded' : ''}`}>
            {/* Animated Background */}
            <div className="hero__bg">
                <div className="hero__bg-image"></div>
                <div className="hero__bg-overlay"></div>
                <div className="hero__particles">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="hero__particle" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${8 + Math.random() * 7}s`
                        }}></div>
                    ))}
                </div>
                <div className="hero__glow hero__glow--1"></div>
                <div className="hero__glow hero__glow--2"></div>
                <div className="hero__glow hero__glow--3"></div>
            </div>

            {/* Animated Lines */}
            <div className="hero__lines">
                <div className="hero__line hero__line--1"></div>
                <div className="hero__line hero__line--2"></div>
                <div className="hero__line hero__line--3"></div>
                <div className="hero__line hero__line--4"></div>
            </div>

            {/* Main Content - Centered */}
            <div className="hero__content">
                {/* Top Label */}
                <div className="hero__label">
                    <span className="hero__label-dot"></span>
                    <span className="hero__label-text">SINCE 1998</span>
                    <span className="hero__label-line"></span>
                    <span className="hero__label-text">WORLDWIDE</span>
                    <span className="hero__label-dot"></span>
                </div>

                {/* Bold Title */}
                <h1 className="hero__title">
                    <span className="hero__title-word">DRIVE</span>
                    <span className="hero__title-word hero__title-word--gold">LUXURY</span>
                </h1>

                {/* Elegant Tagline */}
                <p className="hero__tagline">
                    Experience the extraordinary. Own the exceptional.
                </p>

                {/* Elegant Divider */}
                <div className="hero__divider">
                    <span className="hero__divider-line"></span>
                    <span className="hero__divider-icon">⬡</span>
                    <span className="hero__divider-line"></span>
                </div>

                {/* CTA Buttons */}
                <div className="hero__cta">
                    <a href="#products" className="hero__btn hero__btn--primary">
                        <span className="hero__btn-text">Explore Collection</span>
                        <span className="hero__btn-icon">→</span>
                    </a>
                    <a href="#contact" className="hero__btn hero__btn--outline">
                        <span className="hero__btn-text">Book Test Drive</span>
                    </a>
                </div>

                {/* Floating Stats */}
                <div className="hero__stats">
                    <div className="hero__stat">
                        <span className="hero__stat-number" data-count="250">250+</span>
                        <span className="hero__stat-label">Exotic Cars</span>
                    </div>
                    <div className="hero__stat-separator"></div>
                    <div className="hero__stat">
                        <span className="hero__stat-number" data-count="50">50+</span>
                        <span className="hero__stat-label">Brands</span>
                    </div>
                    <div className="hero__stat-separator"></div>
                    <div className="hero__stat">
                        <span className="hero__stat-number" data-count="15">15K+</span>
                        <span className="hero__stat-label">Clients</span>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hero__scroll">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel"></div>
                </div>
                <span className="hero__scroll-text">Scroll</span>
            </div>

            {/* Corner Accents */}
            <div className="hero__corner hero__corner--tl"></div>
            <div className="hero__corner hero__corner--tr"></div>
            <div className="hero__corner hero__corner--bl"></div>
            <div className="hero__corner hero__corner--br"></div>
        </section>
    );
};

export default Hero;
