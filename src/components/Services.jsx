import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Services.css';

const Services = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();

    const services = [
        {
            icon: '◈',
            title: 'Vehicle Acquisition',
            description: 'Global sourcing of rare and exclusive automobiles from private collections, auctions, and authorized dealers worldwide.',
            features: ['Private Sales', 'Auction Bidding', 'Factory Orders'],
        },
        {
            icon: '⬡',
            title: 'Authentication & Inspection',
            description: 'Comprehensive 200-point inspection and provenance verification by certified master technicians.',
            features: ['200-Point Check', 'History Verification', 'Expert Certification'],
        },
        {
            icon: '◇',
            title: 'Financing Solutions',
            description: 'Tailored financing packages designed for high-net-worth individuals with competitive rates and flexible terms.',
            features: ['Competitive Rates', 'Flexible Terms', 'Quick Approval'],
        },
        {
            icon: '○',
            title: 'Global Delivery',
            description: 'White-glove enclosed transport service to any destination worldwide with full insurance coverage.',
            features: ['Enclosed Transport', 'Full Insurance', 'Door-to-Door'],
        },
        {
            icon: '▽',
            title: 'Concierge Care',
            description: 'Dedicated personal advisor for all your automotive needs, from purchase to maintenance scheduling.',
            features: ['24/7 Support', 'Personal Advisor', 'VIP Access'],
        },
        {
            icon: '★',
            title: 'Collection Management',
            description: 'Professional storage, maintenance, and management services for multi-vehicle collections.',
            features: ['Climate Storage', 'Regular Maintenance', 'Fleet Management'],
        },
    ];

    return (
        <section id="services" className="services section">
            {/* Background */}
            <div className="services__bg">
                <div className="services__bg-lines"></div>
                <div className="services__bg-glow services__bg-glow--1"></div>
                <div className="services__bg-glow services__bg-glow--2"></div>
            </div>

            <div className="container">
                {/* Header */}
                <div className="services__header">
                    <span className="section-label">What We Offer</span>
                    <h2 className="services__title">
                        Premium <span className="text-gradient">Services</span>
                    </h2>
                    <p className="services__subtitle">
                        Comprehensive luxury automotive services tailored to meet the highest expectations
                    </p>
                </div>

                {/* Services Grid */}
                <div
                    ref={sectionRef}
                    className={`services__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="services__card"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="services__card-icon">
                                <span>{service.icon}</span>
                            </div>
                            <h3 className="services__card-title">{service.title}</h3>
                            <p className="services__card-desc">{service.description}</p>
                            <ul className="services__card-features">
                                {service.features.map((feature, i) => (
                                    <li key={i}>
                                        <span className="services__feature-check">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="services__card-shine"></div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="services__cta">
                    <p className="services__cta-text">Need a custom solution for your collection?</p>
                    <a href="#contact" className="btn btn-primary">
                        Schedule Consultation
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
