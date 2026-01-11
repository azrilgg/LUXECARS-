import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#guarantee', label: 'Guarantee' },
        { href: '#popular', label: 'Popular' },
        { href: '#products', label: 'Products' },
        { href: '#faq', label: 'FAQ' },
        { href: '#contact', label: 'Contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__container container">
                {/* Logo */}
                <a href="#home" className="navbar__logo" onClick={(e) => scrollToSection(e, '#home')}>
                    <span className="navbar__logo-icon">⬡</span>
                    <span className="navbar__logo-text">LUXE<span className="text-gold">CARS</span></span>
                </a>

                {/* Desktop Navigation */}
                <ul className="navbar__menu">
                    {navLinks.map((link) => (
                        <li key={link.href} className="navbar__menu-item">
                            <a
                                href={link.href}
                                className="navbar__menu-link"
                                onClick={(e) => scrollToSection(e, link.href)}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <a href="#contact" className="navbar__cta btn btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
                    Book Test Drive
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    className={`navbar__mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`navbar__mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="navbar__mobile-list">
                    {navLinks.map((link, index) => (
                        <li
                            key={link.href}
                            className="navbar__mobile-item"
                            style={{ transitionDelay: `${index * 0.05}s` }}
                        >
                            <a
                                href={link.href}
                                className="navbar__mobile-link"
                                onClick={(e) => scrollToSection(e, link.href)}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="navbar__mobile-item navbar__mobile-cta">
                        <a href="#contact" className="btn btn-primary" onClick={(e) => scrollToSection(e, '#contact')}>
                            Book Test Drive
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
