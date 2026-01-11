import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './About.css';

const About = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [imageRef, imageVisible] = useScrollAnimation();

    const stats = [
        { number: '25+', label: 'Years Experience' },
        { number: '500+', label: 'Cars Delivered' },
        { number: '98%', label: 'Client Satisfaction' },
        { number: '24/7', label: 'Premium Support' },
    ];

    const features = [
        {
            icon: '◈',
            title: 'Curated Selection',
            description: 'Hand-picked collection of the world\'s finest automobiles',
        },
        {
            icon: '◇',
            title: 'Expert Guidance',
            description: 'Personalized consultation from luxury car specialists',
        },
        {
            icon: '⬡',
            title: 'Global Delivery',
            description: 'White-glove delivery service to any destination worldwide',
        },
    ];

    return (
        <section id="about" className="about section">
            {/* Background Elements */}
            <div className="about__bg-element about__bg-element--1"></div>
            <div className="about__bg-element about__bg-element--2"></div>

            <div className="container">
                <div
                    ref={sectionRef}
                    className={`about__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {/* Image Side */}
                    <div
                        ref={imageRef}
                        className={`about__image-wrapper animate-fade-left ${imageVisible ? 'visible' : ''}`}
                    >
                        <div className="about__image">
                            <img
                                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80"
                                alt="Luxury car showroom"
                            />
                            <div className="about__image-overlay"></div>
                        </div>

                        {/* Floating Card */}
                        <div className="about__floating-card">
                            <div className="about__floating-icon">★</div>
                            <div className="about__floating-content">
                                <span className="about__floating-number">4.9</span>
                                <span className="about__floating-label">Excellent Rating</span>
                            </div>
                        </div>

                        {/* Decorative Frame */}
                        <div className="about__frame about__frame--gold"></div>
                    </div>

                    {/* Content Side */}
                    <div className="about__content">
                        <div className="section-label">About Us</div>
                        <h2 className="about__title">
                            Redefining <span className="text-gradient">Luxury</span> Since 1998
                        </h2>
                        <p className="about__description">
                            For over two decades, LUXEMOTORS has been the premier destination for
                            discerning collectors and enthusiasts seeking the world's most extraordinary automobiles.
                            Our unwavering commitment to excellence has established us as the trusted partner
                            for those who demand nothing but perfection.
                        </p>
                        <p className="about__description">
                            Every vehicle in our collection represents the pinnacle of automotive artistry,
                            carefully selected to meet our exacting standards of quality, provenance, and exclusivity.
                        </p>

                        {/* Features */}
                        <div className="about__features">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="about__feature"
                                    style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
                                >
                                    <div className="about__feature-icon">{feature.icon}</div>
                                    <div className="about__feature-content">
                                        <h4 className="about__feature-title">{feature.title}</h4>
                                        <p className="about__feature-desc">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="about__cta">
                            <a href="#contact" className="btn btn-primary">
                                Schedule Consultation
                            </a>
                            <a href="#products" className="btn btn-ghost">
                                View Collection →
                            </a>
                        </div>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="about__stats">
                    {stats.map((stat, index) => (
                        <div key={index} className="about__stat">
                            <span className="about__stat-number">{stat.number}</span>
                            <span className="about__stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
