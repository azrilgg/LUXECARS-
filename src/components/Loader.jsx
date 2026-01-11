import { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState(1);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        // Simulate loading progress
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 150);

        // Phase transitions
        const phaseTimer1 = setTimeout(() => setPhase(2), 800);
        const phaseTimer2 = setTimeout(() => setPhase(3), 1600);
        const phaseTimer3 = setTimeout(() => setPhase(4), 2400);

        // Exit animation
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => onComplete && onComplete(), 800);
        }, 3500);

        return () => {
            clearInterval(progressInterval);
            clearTimeout(phaseTimer1);
            clearTimeout(phaseTimer2);
            clearTimeout(phaseTimer3);
            clearTimeout(exitTimer);
        };
    }, [onComplete]);

    return (
        <div className={`loader ${isExiting ? 'loader--exit' : ''}`}>
            {/* Background Effects */}
            <div className="loader__bg">
                <div className="loader__bg-gradient"></div>
                <div className="loader__particles">
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="loader__particle"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${3 + Math.random() * 4}s`,
                            }}
                        />
                    ))}
                </div>
                <div className="loader__glow loader__glow--1"></div>
                <div className="loader__glow loader__glow--2"></div>
                <div className="loader__glow loader__glow--3"></div>
            </div>

            {/* Main Content */}
            <div className="loader__content">
                {/* Logo Animation */}
                <div className={`loader__logo ${phase >= 1 ? 'active' : ''}`}>
                    <div className="loader__logo-icon">
                        <span className="loader__logo-hex">⬡</span>
                        <div className="loader__logo-ring"></div>
                        <div className="loader__logo-ring loader__logo-ring--2"></div>
                    </div>
                </div>

                {/* Brand Name */}
                <div className={`loader__brand ${phase >= 2 ? 'active' : ''}`}>
                    <span className="loader__brand-text">
                        {'LUXECARS'.split('').map((char, i) => (
                            <span key={i} className="loader__char" style={{ animationDelay: `${i * 0.1}s` }}>
                                {char}
                            </span>
                        ))}
                    </span>
                    <span className="loader__brand-text loader__brand-text--gold">
                        {'CARS'.split('').map((char, i) => (
                            <span key={i} className="loader__char" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                                {char}
                            </span>
                        ))}
                    </span>
                </div>

                {/* Tagline */}
                <div className={`loader__tagline ${phase >= 3 ? 'active' : ''}`}>
                    <span>Experience Automotive Excellence</span>
                </div>

                {/* Progress Bar */}
                <div className={`loader__progress ${phase >= 2 ? 'active' : ''}`}>
                    <div className="loader__progress-track">
                        <div
                            className="loader__progress-fill"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                    <span className="loader__progress-text">{Math.floor(Math.min(progress, 100))}%</span>
                </div>

                {/* Loading Text */}
                <div className={`loader__status ${phase >= 3 ? 'active' : ''}`}>
                    <span className="loader__status-text">
                        {progress < 30 && 'Initializing Experience...'}
                        {progress >= 30 && progress < 60 && 'Loading Assets...'}
                        {progress >= 60 && progress < 90 && 'Preparing Collection...'}
                        {progress >= 90 && 'Almost Ready...'}
                    </span>
                </div>
            </div>

            {/* Corner Decorations */}
            <div className="loader__corner loader__corner--tl"></div>
            <div className="loader__corner loader__corner--tr"></div>
            <div className="loader__corner loader__corner--bl"></div>
            <div className="loader__corner loader__corner--br"></div>

            {/* Reveal Curtains */}
            <div className="loader__curtain loader__curtain--left"></div>
            <div className="loader__curtain loader__curtain--right"></div>
        </div>
    );
};

export default Loader;
