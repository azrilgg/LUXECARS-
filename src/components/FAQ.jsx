import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './FAQ.css';

const FAQ = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
        {
            question: 'What financing options are available for luxury vehicles?',
            answer: 'We offer a comprehensive range of financing solutions tailored to high-net-worth individuals. Our partnerships with premier financial institutions provide competitive rates, flexible terms from 24 to 84 months, and customized payment structures. We also offer lease-to-own programs and balloon payment options for maximum flexibility.',
        },
        {
            question: 'How does your vehicle inspection process work?',
            answer: 'Every vehicle undergoes our rigorous 200-point inspection conducted by factory-trained technicians. This includes comprehensive mechanical evaluation, bodywork assessment, interior examination, and electronic systems testing. We also verify complete service history, ownership documentation, and authenticity certification through independent experts.',
        },
        {
            question: 'Do you offer international delivery services?',
            answer: 'Yes, we provide white-glove delivery services to any location worldwide. Our logistics team handles all aspects including customs documentation, secure enclosed transport, and final delivery to your specified address. We also arrange for proper insurance coverage throughout the entire shipping process.',
        },
        {
            question: 'What warranty coverage do you provide?',
            answer: 'All vehicles come with our exclusive LuxeMotors Assurance Program, offering up to 5 years of comprehensive coverage. This includes mechanical and electrical components, 24/7 roadside assistance, and access to our global service network. Extended warranty options are also available for additional peace of mind.',
        },
        {
            question: 'Can I trade in my current vehicle?',
            answer: 'Absolutely. We accept trade-ins of luxury and exotic vehicles of all makes and models. Our expert appraisers will provide a fair market valuation, and we can apply the trade-in value directly toward your purchase. We handle all paperwork and title transfers for a seamless transaction.',
        },
        {
            question: 'How do I schedule a private viewing or test drive?',
            answer: 'Private viewings and test drives can be arranged at your convenience. Simply contact our concierge team through the website, phone, or email to schedule an appointment. We can host you at our showroom or arrange for the vehicle to be brought to your preferred location for a personalized experience.',
        },
        {
            question: 'What makes LuxeMotors different from other dealers?',
            answer: 'LuxeMotors combines 25+ years of expertise with an unwavering commitment to excellence. We offer a curated selection of authenticated vehicles, personalized concierge service, comprehensive warranties, and a global network of satisfied collectors. Our reputation is built on trust, transparency, and delivering an exceptional ownership experience.',
        },
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return ( 
        <section id="faq" className="faq section">
            {/* Background */}
            <div className="faq__bg"></div>

            <div className="container">
                <div className="faq__wrapper">
                    {/* Left Side - Header */}
                    <div className="faq__header">
                        <span className="section-label">FAQ</span>
                        <h2 className="faq__title">
                            Frequently Asked <span className="text-gradient">Questions</span>
                        </h2>
                        <p className="faq__subtitle">
                            Find answers to common questions about our services, policies, and the
                            exceptional experience we provide to every client.
                        </p>

                        {/* Contact CTA */}
                        <div className="faq__contact">
                            <div className="faq__contact-icon">?</div>
                            <div className="faq__contact-content">
                                <span className="faq__contact-title">Still have questions?</span>
                                <span className="faq__contact-text">We're here to help 24/7</span>
                            </div>
                            <a href="#contact" className="btn btn-primary faq__contact-btn">
                                Contact Us
                            </a>
                        </div>
                    </div>

                    {/* Right Side - Accordion */}
                    <div
                        ref={sectionRef}
                        className={`faq__accordion ${sectionVisible ? 'visible' : ''}`}
                    >
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq__item ${activeIndex === index ? 'active' : ''}`}
                                style={{ transitionDelay: `${index * 0.05}s` }}
                            >
                                <button
                                    className="faq__question"
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={activeIndex === index}
                                >
                                    <span className="faq__question-number">0{index + 1}</span>
                                    <span className="faq__question-text">{faq.question}</span>
                                    <span className="faq__question-icon">
                                        <span></span>
                                        <span></span> 
                                    </span>
                                </button>
                                <div className="faq__answer">
                                    <div className="faq__answer-content">
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
