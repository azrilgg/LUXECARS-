import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Guarantee.css';

const Guarantee = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();

    const guarantees = [
        {
            icon: '◆',
            title: 'Certified Authenticity',
            description: 'Every vehicle comes with complete documentation and provenance verification from independent experts.',
            highlight: '100% Verified',
        },
        {
            icon: '◈',
            title: 'Premium Warranty',
            description: 'Comprehensive coverage protecting your investment with our exclusive extended warranty program.',
            highlight: '5-Year Coverage',
        },
        {
            icon: '⬡',
            title: 'Concierge Service',
            description: 'Dedicated personal advisor available around the clock for all your automotive needs.',
            highlight: '24/7 Support',
        },
        {
            icon: '◇',
            title: 'Secure Transactions',
            description: 'Bank-level security protocols ensuring complete protection for all financial transactions.',
            highlight: 'Fully Insured',
        },
        {
            icon: '○',
            title: 'Quality Inspection',
            description: '200-point inspection by certified technicians before every vehicle delivery.',
            highlight: '200+ Checks',
        },
        {
            icon: '▽',
            title: 'Satisfaction Guarantee',
            description: 'Return policy within 7 days if the vehicle doesn\'t meet your expectations.',
            highlight: '7-Day Returns',
        },
    ];

    return (
        <section id="guarantee" className="guarantee section">
            {/* Background Pattern */}
            <div className="guarantee__pattern"></div>
            <div className="guarantee__glow"></div>

            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <span className="section-label">Our Promise</span>
                    <h2 className="section-title">
                        Uncompromising <span className="text-gradient">Guarantees</span>
                    </h2>
                    <p className="section-subtitle">
                        We stand behind every vehicle with ironclad commitments that protect your investment
                        and ensure complete peace of mind.
                    </p>
                </div>

                {/* Guarantees Grid */}
                <div
                    ref={sectionRef}
                    className={`guarantee__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {guarantees.map((item, index) => (
                        <div
                            key={index}
                            className="guarantee__card"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="guarantee__card-glow"></div>
                            <div className="guarantee__card-content">
                                <div className="guarantee__icon">
                                    <span>{item.icon}</span>
                                </div>
                                <div className="guarantee__highlight">{item.highlight}</div>
                                <h3 className="guarantee__title">{item.title}</h3>
                                <p className="guarantee__description">{item.description}</p>
                            </div>
                            <div className="guarantee__card-border"></div>
                        </div>
                    ))}
                </div>

                {/* Trust Banner */}
                <div className="guarantee__banner">
                    <div className="guarantee__banner-content">
                        <div className="guarantee__banner-icon">✓</div>
                        <div className="guarantee__banner-text">
                            <span className="guarantee__banner-title">Trusted by 15,000+ Collectors Worldwide</span>
                            <span className="guarantee__banner-subtitle">Industry-leading reputation built on transparency and excellence</span>
                        </div>
                    </div>
                    <a href="#contact" className="btn btn-primary">Get Started Today</a>
                </div>
            </div>
        </section>
    );
};

export default Guarantee;
