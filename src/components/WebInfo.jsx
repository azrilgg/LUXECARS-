import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './WebInfo.css';

const WebInfo = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();

    const infoCards = [
        {
            icon: '◈',
            number: '01',
            title: 'Heritage & Legacy',
            description: 'Founded in 1998, LuxeCars has grown from a single showroom to the world\'s premier luxury automotive destination with presence in 25 countries.',
            highlight: '25+ Years',
        },
        {
            icon: '⬡',
            number: '02',
            title: 'Expert Curation',
            description: 'Our team of automotive specialists hand-selects each vehicle, ensuring only the finest examples of engineering excellence join our collection.',
            highlight: '200+ Experts',
        },
        {
            icon: '◇',
            number: '03',
            title: 'Global Network',
            description: 'Access our worldwide network of exclusive partners, collectors, and enthusiasts spanning across Europe, Americas, Asia, and Middle East.',
            highlight: '50+ Countries',
        },
        {
            icon: '○',
            number: '04',
            title: 'Concierge Service',
            description: 'Experience white-glove treatment from inquiry to delivery with dedicated personal advisors available around the clock for your needs.',
            highlight: '24/7 Support',
        },
    ];

    const achievements = [
        { value: '15K+', label: 'Happy Clients', icon: '★' },
        { value: '500+', label: 'Cars Delivered', icon: '◆' },
        { value: '98%', label: 'Satisfaction Rate', icon: '♦' },
        { value: '$2B+', label: 'Transaction Value', icon: '◈' },
    ];

    const partners = [
        { name: 'Ferrari', logo: 'https://www.carlogos.org/car-logos/ferrari-logo.png' },
        { name: 'Lamborghini', logo: 'https://www.carlogos.org/car-logos/lamborghini-logo.png' },
        { name: 'McLaren', logo: 'https://www.carlogos.org/car-logos/mclaren-logo.png' },
        { name: 'Porsche', logo: 'https://www.carlogos.org/car-logos/porsche-logo.png' },
        { name: 'Bugatti', logo: 'https://www.carlogos.org/car-logos/bugatti-logo.png' },
        { name: 'Rolls-Royce', logo: 'https://www.carlogos.org/car-logos/rolls-royce-logo.png' },
        { name: 'Bentley', logo: 'https://www.carlogos.org/car-logos/bentley-logo.png' },
        { name: 'Aston Martin', logo: 'https://www.carlogos.org/car-logos/aston-martin-logo.png' },
        { name: 'Maserati', logo: 'https://www.carlogos.org/car-logos/maserati-logo.png' },
        { name: 'Koenigsegg', logo: 'https://www.carlogos.org/car-logos/koenigsegg-logo.png' },
    ];

    // Double the partners for seamless infinite loop
    const doubledPartners = [...partners, ...partners];

    return (
        <section id="webinfo" className="webinfo section">
            {/* Background */}
            <div className="webinfo__bg">
                <div className="webinfo__bg-pattern"></div>
                <div className="webinfo__bg-glow webinfo__bg-glow--1"></div>
                <div className="webinfo__bg-glow webinfo__bg-glow--2"></div>
            </div>

            {/* Floating Corner Elements */}
            <div className="webinfo__corner webinfo__corner--tl"></div>
            <div className="webinfo__corner webinfo__corner--br"></div>

            <div className="container">
                {/* Section Header */}
                <div className="webinfo__header">
                    <div className="webinfo__header-label">
                        <span className="webinfo__header-line"></span>
                        <span>WHO WE ARE</span>
                        <span className="webinfo__header-line"></span>
                    </div>
                    <h2 className="webinfo__header-title">
                        The <span className="text-gradient">Ultimate</span> Destination<br />
                        for Automotive Excellence
                    </h2>
                    <p className="webinfo__header-subtitle">
                        Where passion meets precision. LuxeCars represents the pinnacle of luxury
                        automotive excellence, connecting discerning collectors with the world's
                        most extraordinary vehicles.
                    </p>
                </div>

                {/* Main Content */}
                <div
                    ref={sectionRef}
                    className={`webinfo__content ${sectionVisible ? 'visible' : ''}`}
                >
                    {/* Info Cards Grid */}
                    <div className="webinfo__cards">
                        {infoCards.map((card, index) => (
                            <div
                                key={index}
                                className="webinfo__card"
                                style={{ transitionDelay: `${index * 0.15}s` }}
                            >
                                <div className="webinfo__card-header">
                                    <span className="webinfo__card-number">{card.number}</span>
                                    <span className="webinfo__card-icon">{card.icon}</span>
                                </div>
                                <div className="webinfo__card-highlight">{card.highlight}</div>
                                <h3 className="webinfo__card-title">{card.title}</h3>
                                <p className="webinfo__card-desc">{card.description}</p>
                                <div className="webinfo__card-glow"></div>
                            </div>
                        ))}
                    </div>

                    {/* Center Showcase */}
                    <div className="webinfo__showcase">
                        <div className="webinfo__showcase-image">
                            <img
                                src="https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80"
                                alt="Luxury Showroom"
                            />
                            <div className="webinfo__showcase-overlay"></div>
                            <div className="webinfo__showcase-badge">
                                <span className="webinfo__showcase-badge-icon">⬡</span>
                                <span className="webinfo__showcase-badge-text">Est. 1998</span>
                            </div>
                        </div>

                        {/* Mission Statement */}
                        <div className="webinfo__mission">
                            <div className="webinfo__mission-icon">"</div>
                            <p className="webinfo__mission-text">
                                Our mission is to redefine the luxury automotive experience by delivering
                                unparalleled service, exceptional vehicles, and lasting relationships with
                                every client we serve.
                            </p>
                            <div className="webinfo__mission-author">
                                <span className="webinfo__mission-name">Jonathan Sterling</span>
                                <span className="webinfo__mission-role">Founder & CEO</span>
                            </div>
                        </div>
                    </div>

                    {/* Achievements Bar */}
                    <div className="webinfo__achievements">
                        {achievements.map((item, index) => (
                            <div
                                key={index}
                                className="webinfo__achievement"
                                style={{ transitionDelay: `${0.6 + index * 0.1}s` }}
                            >
                                <span className="webinfo__achievement-icon">{item.icon}</span>
                                <span className="webinfo__achievement-value">{item.value}</span>
                                <span className="webinfo__achievement-label">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Partners - Infinite Loop Marquee */}
            <div className="webinfo__partners">
                <div className="webinfo__partners-header">
                    <span className="webinfo__partners-line"></span>
                    <span className="webinfo__partners-label">AUTHORIZED PARTNERS</span>
                    <span className="webinfo__partners-line"></span>
                </div>

                <div className="webinfo__marquee">
                    <div className="webinfo__marquee-track">
                        {doubledPartners.map((partner, index) => (
                            <div key={index} className="webinfo__partner">
                                <div className="webinfo__partner-logo">
                                    <img src={partner.logo} alt={partner.name} />
                                </div>
                                <span className="webinfo__partner-name">{partner.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Reverse Direction Marquee */}
                <div className="webinfo__marquee webinfo__marquee--reverse">
                    <div className="webinfo__marquee-track">
                        {doubledPartners.map((partner, index) => (
                            <div key={index} className="webinfo__partner">
                                <div className="webinfo__partner-logo">
                                    <img src={partner.logo} alt={partner.name} />
                                </div>
                                <span className="webinfo__partner-name">{partner.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WebInfo;
