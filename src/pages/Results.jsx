import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { RefreshCw, MapPin, Calendar, Leaf, Star, Heart, Info } from 'lucide-react';
import { fruitDatabase } from '../data/fruits';

const DEMO_FRUIT = fruitDatabase[0]; // Apple as demo fallback

export default function Results() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const confidenceBarRef = useRef(null);

    const result = state?.result;
    const imageURL = state?.imageURL;
    const fruit = result?.fruitData || DEMO_FRUIT;
    const confidence = result?.confidence || 82;
    const rawLabel = result?.rawLabel || fruit?.name;
    const isGeneric = result?.isGeneric;

    useEffect(() => {
        if (!state) return;
        // Animate confidence bar
        const bar = confidenceBarRef.current;
        if (bar) {
            bar.style.setProperty('--target-width', `${confidence}%`);
            bar.style.width = `${confidence}%`;
        }
    }, [confidence, state]);

    if (!state && !imageURL) {
        return (
            <div className="scan-page">
                <div className="container" style={{ maxWidth: 640, textAlign: 'center', paddingTop: 40 }}>
                    <div style={{ fontSize: '5rem', marginBottom: 20 }}>🔍</div>
                    <h2 style={{ marginBottom: 12 }}>No Results Yet</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
                        You haven't scanned a fruit yet. Go to the Scan page to get started!
                    </p>
                    <Link to="/scan" className="btn btn-primary">📸 Scan a Fruit</Link>
                </div>
            </div>
        );
    }

    const ripeness = (() => {
        if (!fruit) return 'Unknown';
        // Simple heuristic: if raw label contains specific words
        if (rawLabel && (rawLabel.toLowerCase().includes('unripe') || rawLabel.toLowerCase().includes('green'))) return 'Raw';
        return 'Ripe';
    })();

    const ripeColor = ripeness === 'Ripe' ? '#4CAF50' : '#FFC107';

    return (
        <div className="results-page">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                    <h1 className="section-title">Detection Results 🎯</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Here's what our AI found in your image
                    </p>
                </div>

                <div className="results-grid animate-fade-up">
                    {/* Image Card */}
                    <div className="result-image-card">
                        {imageURL ? (
                            <img src={imageURL} alt="Analyzed fruit" className="result-image" />
                        ) : (
                            <div className="result-image" style={{ background: fruit?.bgColor || '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem' }}>
                                {fruit?.emoji || '🍎'}
                            </div>
                        )}
                        <div className="result-image-caption">
                            <div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                                    AI Confidence Score
                                </div>
                                <div className="confidence-bar-wrapper">
                                    <div
                                        ref={confidenceBarRef}
                                        className="confidence-bar"
                                        style={{ width: '0%', transition: 'width 1.2s ease' }}
                                    />
                                </div>
                            </div>
                            <div style={{
                                marginLeft: 16,
                                fontSize: '1.5rem',
                                fontWeight: 800,
                                fontFamily: 'Poppins',
                                color: confidence > 70 ? 'var(--green-500)' : 'var(--orange-500)',
                                whiteSpace: 'nowrap'
                            }}>
                                {confidence}%
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="result-details">
                        {/* Fruit Header */}
                        <div className="result-header animate-slide-right" style={{ animationDelay: '0.1s' }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: 8 }}>{fruit?.emoji || '🍎'}</div>
                            <div className="result-header-name">{fruit?.name || rawLabel || 'Unknown Fruit'}</div>
                            <div className="result-header-sci">{fruit?.scientificName || 'Classification in progress'}</div>
                            <div className="result-badges">
                                <span className={`badge ${ripeness === 'Ripe' ? 'badge-ripe' : 'badge-raw'}`}>
                                    {ripeness === 'Ripe' ? '✅' : '🟡'} {ripeness}
                                </span>
                                {fruit?.seasons?.map(s => (
                                    <span key={s} className="badge badge-season">🗓️ {s}</span>
                                ))}
                                {fruit?.origin && (
                                    <span className="badge badge-origin">📍 {fruit.origin.split('(')[0].trim()}</span>
                                )}
                            </div>
                        </div>

                        {/* Species Info */}
                        {fruit && (
                            <div className="result-info-card animate-slide-right" style={{ animationDelay: '0.2s' }}>
                                <div className="result-info-title"><Leaf size={16} /> Species & Variety</div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    <div style={{ background: 'var(--bg-card-alt)', borderRadius: 12, padding: '14px 16px' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Variety</div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{fruit.variety}</div>
                                    </div>
                                    <div style={{ background: 'var(--bg-card-alt)', borderRadius: 12, padding: '14px 16px' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Origin</div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{fruit.origin}</div>
                                    </div>
                                    <div style={{ background: 'var(--bg-card-alt)', borderRadius: 12, padding: '14px 16px', gridColumn: '1/-1' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ripeness Cues</div>
                                        <div style={{ fontWeight: 500, fontSize: '0.9rem', color: ripeness === 'Ripe' ? 'var(--green-600)' : 'var(--orange-600)' }}>
                                            {ripeness === 'Ripe' ? fruit.ripeIndicators : fruit.rawIndicators}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Nutrition */}
                        {fruit?.nutrition && (
                            <div className="result-info-card animate-slide-right" style={{ animationDelay: '0.3s' }}>
                                <div className="result-info-title"><Star size={16} /> Nutrition Facts (per 100g)</div>
                                <div className="nutrition-grid">
                                    {[
                                        { label: 'Calories', value: fruit.calories, unit: 'kcal' },
                                        { label: 'Vitamin C', value: `${fruit.nutrition.vitamin_c}`, unit: 'mg' },
                                        { label: 'Fiber', value: `${fruit.nutrition.fiber}`, unit: 'g' },
                                        { label: 'Sugar', value: `${fruit.nutrition.sugar}`, unit: 'g' },
                                        { label: 'Protein', value: `${fruit.nutrition.protein}`, unit: 'g' },
                                        { label: 'Carbs', value: `${fruit.nutrition.carbs}`, unit: 'g' },
                                    ].map((n, i) => (
                                        <div key={i} className="nutrition-item">
                                            <div className="nutrition-value">{n.value}</div>
                                            <div className="nutrition-label">{n.label}<br /><span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{n.unit}</span></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Health Benefits */}
                        {fruit?.benefits && (
                            <div className="result-info-card animate-slide-right" style={{ animationDelay: '0.4s' }}>
                                <div className="result-info-title"><Heart size={16} /> Health Benefits</div>
                                <ul className="benefits-list">
                                    {fruit.benefits.map((b, i) => (
                                        <li key={i}>
                                            <span className="benefit-check">✓</span>
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Seasonal Info */}
                        {fruit && (
                            <div className="result-info-card animate-slide-right" style={{ animationDelay: '0.5s' }}>
                                <div className="result-info-title"><Calendar size={16} /> Seasonal Availability</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                    {['Spring', 'Summer', 'Autumn', 'Winter', 'Year-round'].map(season => {
                                        const active = fruit.seasons.some(s => s.toLowerCase() === season.toLowerCase() || (s === 'Year-round'));
                                        const emojis = { Spring: '🌸', Summer: '☀️', Autumn: '🍂', Winter: '❄️', 'Year-round': '🌍' };
                                        return (
                                            <div key={season} style={{
                                                padding: '10px 18px', borderRadius: 50,
                                                background: active ? 'rgba(76,175,80,0.12)' : 'var(--bg-card-alt)',
                                                border: `2px solid ${active ? 'var(--green-500)' : 'var(--border-color)'}`,
                                                color: active ? 'var(--green-600)' : 'var(--text-muted)',
                                                fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6
                                            }}>
                                                {emojis[season]} {season}
                                                {active && <span style={{ fontSize: '0.7rem' }}>✓</span>}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                            <Link to="/scan" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                                <RefreshCw size={18} /> Scan Another Fruit
                            </Link>
                            <Link to="/fruits" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                                <Info size={16} /> View Fruit Database
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
