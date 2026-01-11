import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './WhyChoose.css';

const WhyChoose = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();

    const reasons = [
        {
            number: '01',
            title: 'Unmatched Expertise',
            description: 'Over 25 years of experience in luxury automotive market with certified specialists for every major brand.',
            stat: '25+',
            statLabel: 'Years Experience',
        },
        {
            number: '02',
            title: 'Global Network',
            description: 'Exclusive partnerships with collectors, dealers, and manufacturers across 50+ countries worldwide.',
            stat: '50+',
            statLabel: 'Countries',
        },
        {
            number: '03',
            title: 'Verified Quality',
            description: 'Every vehicle undergoes rigorous 200-point inspection and complete provenance verification.',
            stat: '200',
            statLabel: 'Point Inspection',
        },
        {
            number: '04',
            title: 'Secure Transactions',
            description: 'Bank-grade security with escrow services and comprehensive documentation for every purchase.',
            stat: '100%',
            statLabel: 'Secure',
        },
    ];

    const badges = [
        { icon: '🏆', label: 'Award Winning' },
        { icon: '🔒', label: 'Secure Payment' },
        { icon: '✓', label: 'Verified Dealers' },
        { icon: '⭐', label: '5-Star Rated' },
    ];

    return (
        <section id="why-choose" className="why-choose section">
            {/* Background */}
            <div className="why-choose__bg">
                <div className="why-choose__bg-image"></div>
                <div className="why-choose__bg-overlay"></div>
            </div>

            <div className="container">
                <div
                    ref={sectionRef}
                    className={`why-choose__content ${sectionVisible ? 'visible' : ''}`}
                >
                    {/* Left Content */}
                    <div className="why-choose__info">
                        <span className="section-label">Why LuxeCars</span>
                        <h2 className="why-choose__title">
                            The <span className="text-gradient">Difference</span> is in the Details
                        </h2>
                        <p className="why-choose__desc">
                            When it comes to acquiring world-class automobiles, experience matters.
                            Our commitment to excellence has made us the preferred choice for
                            discerning collectors and enthusiasts worldwide.
                        </p>

                        {/* Trust Badges */}
                        <div className="why-choose__badges">
                            {badges.map((badge, index) => (
                                <div key={index} className="why-choose__badge">
                                    <span className="why-choose__badge-icon">{badge.icon}</span>
                                    <span className="why-choose__badge-label">{badge.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="why-choose__cta">
                            <a href="#contact" className="btn btn-primary">Get Started Today</a>
                            <a href="#about" className="btn btn-outline">Learn More</a>
                        </div>
                    </div>

                    {/* Right - Reasons Grid */}
                    <div className="why-choose__reasons">
                        {reasons.map((reason, index) => (
                            <div
                                key={index}
                                className="why-choose__reason"
                                style={{ transitionDelay: `${index * 0.15}s` }}
                            >
                                <div className="why-choose__reason-header">
                                    <span className="why-choose__reason-number">{reason.number}</span>
                                    <div className="why-choose__reason-stat">
                                        <span className="why-choose__reason-stat-value">{reason.stat}</span>
                                        <span className="why-choose__reason-stat-label">{reason.statLabel}</span>
                                    </div>
                                </div>
                                <h3 className="why-choose__reason-title">{reason.title}</h3>
                                <p className="why-choose__reason-desc">{reason.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;
