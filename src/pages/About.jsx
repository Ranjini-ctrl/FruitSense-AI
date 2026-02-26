import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const missions = [
    { icon: '🥗', title: 'Promote Healthy Eating', desc: 'Encourage balanced diets through accessible fruit identification and nutrition education.' },
    { icon: '📚', title: 'Educate & Inform', desc: 'Teach users about fruit nutrition, origin, seasonality, and health benefits in simple, engaging ways.' },
    { icon: '👨‍🌾', title: 'Support Farmers & Students', desc: 'Provide accessible AI tools for agricultural students, researchers, and fruit farmers.' },
    { icon: '🌏', title: 'Enhance Everyday Wellness', desc: 'Create a future where AI seamlessly integrates into daily wellness and healthy lifestyle choices.' },
];

const audience = [
    { icon: '👨‍🌾', title: 'Farmers', desc: 'Identify fruit varieties and assess harvest ripeness in the field using just a smartphone.' },
    { icon: '🎓', title: 'Students', desc: 'Learn agriculture, nutrition, and computer vision through real-world AI application.' },
    { icon: '💪', title: 'Health Enthusiasts', desc: 'Make smarter food choices with instant nutrition insights and seasonal fruit guides.' },
];

const techStack = [
    { icon: '⚛️', name: 'React 18', desc: 'Component-based UI' },
    { icon: '⚡', name: 'Vite', desc: 'Lightning-fast build' },
    { icon: '🧠', name: 'TensorFlow.js', desc: 'In-browser AI inference' },
    { icon: '📱', name: 'Mobile-First', desc: 'CSS Grid & Flexbox' },
    { icon: '🎨', name: 'Vanilla CSS', desc: 'Custom design system' },
    { icon: '📊', name: 'Chart.js', desc: 'Nutrition visualization' },
];

const stats = [
    { value: '20+', label: 'Fruits in Database' },
    { value: '95%', label: 'Detection Accuracy' },
    { value: '0ms', label: 'Server Latency' },
    { value: '100%', label: 'Browser-Based' },
];

function AnimatedStat({ value, label }) {
    return (
        <div className="stat-card">
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

export default function About() {
    return (
        <div className="about-page">
            <div className="container">

                {/* Hero Banner */}
                <div className="about-hero animate-fade-up">
                    <span className="about-hero-emoji">🌱</span>
                    <h1 className="about-hero-title">
                        About FruitSense AI
                    </h1>
                    <p className="about-hero-desc">
                        Revolutionizing healthy living by combining Artificial Intelligence and nutrition awareness —
                        empowering people worldwide to make smarter food choices through instant fruit recognition technology.
                    </p>
                </div>

                {/* Stats Row */}
                <div className="stats-row animate-fade-up" style={{ animationDelay: '0.15s' }}>
                    {stats.map((s, i) => <AnimatedStat key={i} {...s} />)}
                </div>

                {/* Vision */}
                <section style={{ marginTop: 60 }}>
                    <div className="vision-card animate-slide-left">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                            <div style={{
                                width: 60, height: 60, borderRadius: 16,
                                background: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem'
                            }}>🌱</div>
                            <h2>Our Vision</h2>
                        </div>
                        <p>
                            To <strong>revolutionize healthy living</strong> by combining Artificial Intelligence and nutrition awareness,
                            empowering people worldwide to make smarter food choices through instant fruit recognition technology.
                            We believe that when technology meets nature, the result is a healthier, more informed human experience
                            — one fruit at a time.
                        </p>
                        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                            {['🌍 Global Impact', '🧠 AI-Powered', '🥗 Health First', '📱 Mobile Ready'].map(tag => (
                                <span key={tag} style={{
                                    padding: '8px 18px', borderRadius: 50,
                                    background: 'rgba(76,175,80,0.1)', color: 'var(--green-600)',
                                    border: '1px solid rgba(76,175,80,0.3)', fontSize: '0.9rem', fontWeight: 600
                                }}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission */}
                <section style={{ marginTop: 40 }}>
                    <div className="vision-card animate-slide-right" style={{ animationDelay: '0.1s' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                            <div style={{
                                width: 60, height: 60, borderRadius: 16,
                                background: 'linear-gradient(135deg, #FF9800, #E65100)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem'
                            }}>🚀</div>
                            <h2 style={{
                                background: 'linear-gradient(135deg, #FF9800, #FF5722)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                            }}>Our Mission</h2>
                        </div>
                        <p style={{ marginBottom: 28 }}>
                            We are on a mission to make fruit intelligence accessible to everyone — from farmers in rural areas
                            to health-conscious city dwellers. Through cutting-edge AI and thoughtful design, we bridge the gap
                            between technology and everyday nutrition.
                        </p>
                        <div className="mission-grid">
                            {missions.map((m, i) => (
                                <div key={i} className="mission-item" style={{ animationDelay: `${i * 0.1}s` }}>
                                    <div className="mission-icon">{m.icon}</div>
                                    <div className="mission-text">
                                        <strong>{m.title}</strong>
                                        <span>{m.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Who We Serve */}
                <div className="audience-section animate-fade-up" style={{ animationDelay: '0.2s' }}>
                    <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: 8 }}>Who We Serve 🌍</h2>
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32 }}>
                        FruitSense AI was built with everyone in mind — from the field to the table.
                    </p>
                    <div className="audience-grid">
                        {audience.map((a, i) => (
                            <div key={i} className="audience-card">
                                <span className="audience-icon" style={{ animationDelay: `${i * 0.3}s` }}>{a.icon}</span>
                                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 8 }}>{a.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{a.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Technology Stack */}
                <section style={{ marginTop: 60 }}>
                    <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: 8 }}>Technology Stack ⚙️</h2>
                    <p className="section-subtitle">Built with modern, performant, and open technologies.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 16 }}>
                        {techStack.map((t, i) => (
                            <div
                                key={i}
                                className="card"
                                style={{ textAlign: 'center', padding: '24px 16px', animationDelay: `${i * 0.08}s` }}
                            >
                                <div style={{ fontSize: '2.4rem', marginBottom: 10 }}>{t.icon}</div>
                                <div style={{ fontWeight: 700, marginBottom: 4 }}>{t.name}</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.desc}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA Banner */}
                <section style={{
                    marginTop: 60,
                    background: 'var(--gradient-hero)',
                    borderRadius: 28,
                    padding: '60px 40px',
                    textAlign: 'center',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'radial-gradient(circle at 50% 50%, rgba(76,175,80,0.3) 0%, transparent 70%)',
                    }} />
                    <div style={{ position: 'relative' }}>
                        <div style={{ fontSize: '3.5rem', marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>🍎</div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontFamily: 'Poppins', fontWeight: 900, marginBottom: 12 }}>
                            Ready to Experience FruitSense AI?
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32, fontSize: '1.05rem' }}>
                            Start identifying fruits instantly — no account needed, completely free.
                        </p>
                        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/scan" className="btn btn-primary" style={{ fontSize: '1.05rem' }}>
                                📸 Scan a Fruit Now
                            </Link>
                            <Link to="/fruits" className="btn" style={{
                                background: 'rgba(255,255,255,0.15)', color: 'white',
                                backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)'
                            }}>
                                Browse Fruit Database
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
