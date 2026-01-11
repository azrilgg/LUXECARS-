import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './PopularCars.css';

const PopularCars = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);

    const featuredCars = [
        {
            id: 1,
            name: 'Lamborghini Revuelto',
            tagline: 'The Future of Super Sports Cars',
            category: 'Hypercar',
            price: '$608,358',
            year: '2024',
            specs: {
                power: '1,001',
                powerUnit: 'HP',
                speed: '217',
                speedUnit: 'MPH',
                acceleration: '2.5',
                accelerationUnit: 'SEC',
                engine: 'V12 Hybrid'
            },
            features: ['Carbon Fiber Body', 'Active Aerodynamics', 'Hybrid System'],
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
            color: '#f4c430',
        },
        {
            id: 2,
            name: 'Ferrari SF90 Stradale',
            tagline: 'Where Technology Meets Passion',
            category: 'Hybrid Supercar',
            price: '$507,300',
            year: '2024',
            specs: {
                power: '986',
                powerUnit: 'HP',
                speed: '211',
                speedUnit: 'MPH',
                acceleration: '2.5',
                accelerationUnit: 'SEC',
                engine: 'V8 PHEV'
            },
            features: ['eManettino', 'RAC-e System', 'Active Aero'],
            image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=80',
            color: '#dc143c',
        },
        {
            id: 3,
            name: 'Porsche 911 GT3 RS',
            tagline: 'Born on the Racetrack',
            category: 'Track Monster',
            price: '$223,800',
            year: '2024',
            specs: {
                power: '518',
                powerUnit: 'HP',
                speed: '184',
                speedUnit: 'MPH',
                acceleration: '3.2',
                accelerationUnit: 'SEC',
                engine: 'Flat-6'
            },
            features: ['DRS Wing', 'Roll Cage Ready', 'PDK Transmission'],
            image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
            color: '#32cd32',
        },
        {
            id: 4,
            name: 'McLaren 750S',
            tagline: 'Lighter. Faster. Sharper.',
            category: 'Supercar',
            price: '$324,000',
            year: '2024',
            specs: {
                power: '740',
                powerUnit: 'HP',
                speed: '206',
                speedUnit: 'MPH',
                acceleration: '2.8',
                accelerationUnit: 'SEC',
                engine: 'V8 Twin-Turbo'
            },
            features: ['Monocage III', 'Proactive Damping', 'Carbon Brakes'],
            image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=80',
            color: '#ff6600',
        },
    ];

    // Auto-rotate
    useEffect(() => {
        if (isHovering) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % featuredCars.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isHovering, featuredCars.length]);

    const activeCar = featuredCars[activeIndex];

    return (
        <section id="popular" className="popular section">
            {/* Dynamic Background */}
            <div className="popular__bg">
                <div
                    className="popular__bg-image"
                    style={{ backgroundImage: `url(${activeCar.image})` }}
                ></div>
                <div className="popular__bg-overlay"></div>
                <div className="popular__bg-gradient"></div>
            </div>

            {/* Animated Grid Lines */}
            <div className="popular__grid-lines">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="popular__grid-line" style={{ left: `${20 * (i + 1)}%` }}></div>
                ))}
            </div>

            <div className="container">
                {/* Section Header */}
                <div className="popular__header">
                    <div className="popular__header-label">
                        <span className="popular__header-dot"></span>
                        <span>FEATURED COLLECTION</span>
                    </div>
                    <h2 className="popular__header-title">
                        Most <span className="text-gradient">Popular</span> Choices
                    </h2>
                </div>

                {/* Main Showcase */}
                <div
                    ref={sectionRef}
                    className={`popular__showcase ${sectionVisible ? 'visible' : ''}`}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    {/* Left - Car Info */}
                    <div className="popular__info">
                        <div className="popular__info-badge">
                            <span className="popular__info-badge-icon">★</span>
                            <span>EDITOR'S CHOICE {activeIndex + 1}/{featuredCars.length}</span>
                        </div>

                        <span className="popular__info-category">{activeCar.category}</span>
                        <h3 className="popular__info-name">{activeCar.name}</h3>
                        <p className="popular__info-tagline">{activeCar.tagline}</p>

                        {/* Specs Grid */}
                        <div className="popular__specs">
                            <div className="popular__spec">
                                <span className="popular__spec-value">{activeCar.specs.power}</span>
                                <span className="popular__spec-unit">{activeCar.specs.powerUnit}</span>
                                <span className="popular__spec-label">Power</span>
                            </div>
                            <div className="popular__spec">
                                <span className="popular__spec-value">{activeCar.specs.speed}</span>
                                <span className="popular__spec-unit">{activeCar.specs.speedUnit}</span>
                                <span className="popular__spec-label">Top Speed</span>
                            </div>
                            <div className="popular__spec">
                                <span className="popular__spec-value">{activeCar.specs.acceleration}</span>
                                <span className="popular__spec-unit">{activeCar.specs.accelerationUnit}</span>
                                <span className="popular__spec-label">0-60</span>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="popular__features">
                            {activeCar.features.map((feature, i) => (
                                <span key={i} className="popular__feature">
                                    <span className="popular__feature-icon">◈</span>
                                    {feature}
                                </span>
                            ))}
                        </div>

                        {/* Price & CTA */}
                        <div className="popular__action">
                            <div className="popular__price">
                                <span className="popular__price-label">Starting from</span>
                                <span className="popular__price-value">{activeCar.price}</span>
                            </div>
                            <a href="#contact" className="popular__cta">
                                <span>Inquire Now</span>
                                <span className="popular__cta-icon">→</span>
                            </a>
                        </div>
                    </div>

                    {/* Center - Main Image */}
                    <div className="popular__main-image">
                        <div className="popular__image-frame">
                            <img src={activeCar.image} alt={activeCar.name} key={activeCar.id} />
                            <div className="popular__image-overlay"></div>
                        </div>
                        <div className="popular__image-shadow"></div>
                        <div className="popular__image-glow" style={{ background: `radial-gradient(circle, ${activeCar.color}40 0%, transparent 70%)` }}></div>
                    </div>

                    {/* Right - Navigation */}
                    <div className="popular__nav">
                        {featuredCars.map((car, index) => (
                            <button
                                key={car.id}
                                className={`popular__nav-item ${activeIndex === index ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                <div className="popular__nav-image">
                                    <img src={car.image} alt={car.name} />
                                </div>
                                <div className="popular__nav-info">
                                    <span className="popular__nav-name">{car.name}</span>
                                    <span className="popular__nav-price">{car.price}</span>
                                </div>
                                <div className="popular__nav-indicator"></div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="popular__progress">
                    {featuredCars.map((_, index) => (
                        <button
                            key={index}
                            className={`popular__progress-item ${activeIndex === index ? 'active' : ''}`}
                            onClick={() => setActiveIndex(index)}
                        >
                            <div className="popular__progress-bar">
                                <div
                                    className="popular__progress-fill"
                                    style={{ animationPlayState: activeIndex === index && !isHovering ? 'running' : 'paused' }}
                                ></div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="popular__view-all">
                    <a href="#products" className="popular__view-all-btn">
                        <span>View Full Collection</span>
                        <span className="popular__view-all-count">{featuredCars.length * 50}+ Vehicles</span>
                    </a>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="popular__floats">
                <div className="popular__float popular__float--1">⬡</div>
                <div className="popular__float popular__float--2">◇</div>
            </div>
        </section>
    );
};

export default PopularCars;
