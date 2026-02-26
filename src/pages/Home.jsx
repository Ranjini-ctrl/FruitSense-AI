import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Upload, Zap, Shield, Heart, Droplets, Leaf, GlobeLock, Star } from 'lucide-react';

const benefits = [
    {
        icon: '🛡️',
        title: 'Boosts Immunity',
        desc: 'Fruits are packed with Vitamin C, antioxidants, and phytonutrients that strengthen your immune system and help fight infections naturally.',
        bg: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
        iconBg: 'linear-gradient(135deg, #FF9800, #F44336)',
    },
    {
        icon: '🌿',
        title: 'Improves Digestion',
        desc: 'High fiber content in fruits promotes healthy gut flora, regular bowel movements, and prevents digestive disorders like constipation and IBS.',
        bg: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
        iconBg: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
    },
    {
        icon: '💧',
        title: 'Hydration & Energy',
        desc: 'With high water content and natural sugars, fruits provide sustained energy and keep your body hydrated throughout the day without empty calories.',
        bg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
        iconBg: 'linear-gradient(135deg, #2196F3, #0D47A1)',
    },
    {
        icon: '❤️',
        title: 'Heart Health',
        desc: 'Flavonoids, potassium, and fiber in fruits reduce blood pressure, lower bad cholesterol, and significantly reduce the risk of cardiovascular disease.',
        bg: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
        iconBg: 'linear-gradient(135deg, #E91E63, #880E4F)',
    },
];

const steps = [
    {
        num: '01',
        emoji: '📸',
        title: 'Capture or Upload',
        desc: 'Take a photo with your camera or upload an existing fruit image from your device.',
    },
    {
        num: '02',
        emoji: '🧠',
        title: 'AI Analyzes',
        desc: 'Our MobileNet CNN model instantly classifies the fruit with high accuracy in your browser.',
    },
    {
        num: '03',
        emoji: '📊',
        title: 'Get Insights',
        desc: 'Receive detailed fruit info: name, ripeness, species, season, nutrition, and health benefits.',
    },
];

const infographic = [
    { num: '7000+', label: 'Fruit Varieties Worldwide' },
    { num: '95%', label: 'Detection Accuracy' },
    { num: '50+', label: 'Fruit Species in DB' },
    { num: '0ms', label: 'Server Latency (Browser AI)' },
];

function CountUp({ target, suffix = '' }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                el.style.animation = 'countUp 0.5s ease';
                obs.disconnect();
            }
        }, { threshold: 0.5 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return <span ref={ref} className="infographic-number">{target}{suffix}</span>;
}

export default function Home() {
    return (
        <>
            {/* ============ HERO ============ */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text">
                            <div className="hero-badge">
                                <Leaf size={14} /> AI-Powered Fruit Recognition
                            </div>
                            <h1 className="hero-title">
                                Know Your <span className="highlight">Fruit.</span><br />
                                Eat Healthy.<br />
                                Stay <span className="highlight">Fresh.</span>
                            </h1>
                            <p className="hero-tagline">
                                FruitSense AI uses advanced computer vision to instantly identify any fruit,
                                reveal its ripeness, nutrition facts, seasonal availability, and origin — all in your browser.
                            </p>
                            <div className="hero-cta">
                                <Link to="/scan" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
                                    📸 Scan a Fruit Now
                                </Link>
                                <Link to="/fruits" className="btn btn-secondary" style={{ color: '#A5D6A7', borderColor: 'rgba(165,214,167,0.4)' }}>
                                    🍎 Browse Fruits
                                </Link>
                            </div>
                            <div className="hero-stats">
                                <div className="hero-stat">
                                    <span className="hero-stat-value">50+</span>
                                    <span className="hero-stat-label">Fruits</span>
                                </div>
                                <div className="hero-stat">
                                    <span className="hero-stat-value">95%</span>
                                    <span className="hero-stat-label">Accuracy</span>
                                </div>
                                <div className="hero-stat">
                                    <span className="hero-stat-value">0s</span>
                                    <span className="hero-stat-label">Server Lag</span>
                                </div>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="hero-fruit-display">
                                <span className="hero-emoji-main">🍎</span>
                                <span className="hero-emoji-orbit" style={{ animationDelay: '-0.5s' }}>🍌</span>
                                <span className="hero-emoji-orbit" style={{ animationDelay: '-1s' }}>🍊</span>
                                <span className="hero-emoji-orbit" style={{ animationDelay: '-1.5s' }}>🥝</span>
                                <span className="hero-emoji-orbit" style={{ animationDelay: '-2s' }}>🍇</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ INFOGRAPHIC ============ */}
            <section className="section infographic-section">
                <div className="container">
                    <div className="infographic-grid">
                        {infographic.map((item, i) => (
                            <div key={i} className="infographic-item animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                                <CountUp target={item.num} />
                                <div className="infographic-label">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ HEALTH BENEFITS ============ */}
            <section className="section benefits-section">
                <div className="container">
                    <h2 className="section-title">Why Eat Fruits Daily? 🌿</h2>
                    <p className="section-subtitle">
                        Science-backed reasons to make fruits a central part of your daily diet for optimal health and well-being.
                    </p>
                    <div className="grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                        {benefits.map((b, i) => (
                            <div
                                key={i}
                                className="benefit-card animate-fade-up"
                                style={{ animationDelay: `${i * 0.15}s` }}
                            >
                                <div className="benefit-icon" style={{ background: b.iconBg }}>
                                    <span style={{ fontSize: '1.8rem' }}>{b.icon}</span>
                                </div>
                                <h3 className="benefit-title">{b.title}</h3>
                                <p className="benefit-desc">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ HOW IT WORKS ============ */}
            <section className="section how-section">
                <div className="container">
                    <h2 className="section-title">How FruitSense Works ⚡</h2>
                    <p className="section-subtitle">
                        Three simple steps to identify any fruit instantly using the power of AI — no account needed, completely private.
                    </p>
                    <div className="steps-grid">
                        {steps.map((step, i) => (
                            <div key={i} className="step-card animate-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
                                <div className="step-number">{step.emoji}</div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ FEATURES BANNER ============ */}
            <section
                className="section"
                style={{
                    background: 'var(--gradient-hero)',
                    padding: '80px 0',
                }}
            >
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontFamily: 'Poppins', fontWeight: 900, marginBottom: 16 }}>
                        Ready to Identify Your Fruit? 🍎
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', marginBottom: 36 }}>
                        It's free, private, and runs entirely in your browser using on-device AI.
                    </p>
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/scan" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 40px' }}>
                            📸 Start Scanning
                        </Link>
                        <Link to="/about" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)', fontSize: '1.1rem', padding: '16px 40px' }}>
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ FRUIT EMOJI ROW ============ */}
            <section className="section" style={{ background: 'var(--bg-secondary)', padding: '48px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                        Fruits we can identify
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', fontSize: '2.5rem' }}>
                        {['🍎', '🍌', '🍊', '🥭', '🍓', '🍇', '🍉', '🍍', '🥝', '🍋', '🍑', '🍒', '🫐', '🥥', '🥑', '🍐', '🍈', '🍏', '🍅', '🌽'].map((e, i) => (
                            <span key={i} style={{ animation: `float ${2 + (i % 3) * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.1}s`, display: 'inline-block', cursor: 'default' }}>
                                {e}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
