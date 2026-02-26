import React, { useState, useMemo } from 'react';
import { fruitDatabase } from '../data/fruits';
import { Search, X } from 'lucide-react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale, PointElement, LineElement, Filler,
    Tooltip, Legend, CategoryScale, LinearScale, BarElement
);

const ALL_SEASONS = ['All', 'Spring', 'Summer', 'Autumn', 'Winter', 'Year-round'];
const ALL_ORIGINS = ['All', 'Asia', 'South America', 'North America', 'Africa', 'Europe', 'Central America'];

export default function FruitInfo() {
    const [search, setSearch] = useState('');
    const [seasonFilter, setSeasonFilter] = useState('All');
    const [selectedFruit, setSelectedFruit] = useState(null);
    const [compareA, setCompareA] = useState('Apple');
    const [compareB, setCompareB] = useState('Mango');

    const filtered = useMemo(() => {
        return fruitDatabase.filter(f => {
            const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                f.origin.toLowerCase().includes(search.toLowerCase());
            const matchSeason = seasonFilter === 'All' ||
                f.seasons.some(s => s.toLowerCase() === seasonFilter.toLowerCase() || s === 'Year-round');
            return matchSearch && matchSeason;
        });
    }, [search, seasonFilter]);

    const fruitA = fruitDatabase.find(f => f.name === compareA);
    const fruitB = fruitDatabase.find(f => f.name === compareB);

    const radarData = {
        labels: ['Vitamin C', 'Fiber', 'Sugar', 'Protein', 'Fat', 'Carbs'],
        datasets: [
            {
                label: fruitA?.name || compareA,
                data: fruitA ? [
                    fruitA.nutrition.vitamin_c / 10,
                    fruitA.nutrition.fiber * 5,
                    fruitA.nutrition.sugar,
                    fruitA.nutrition.protein * 10,
                    fruitA.nutrition.fat * 10,
                    fruitA.nutrition.carbs,
                ] : [0, 0, 0, 0, 0, 0],
                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                borderColor: '#4CAF50',
                borderWidth: 2,
                pointBackgroundColor: '#4CAF50',
            },
            {
                label: fruitB?.name || compareB,
                data: fruitB ? [
                    fruitB.nutrition.vitamin_c / 10,
                    fruitB.nutrition.fiber * 5,
                    fruitB.nutrition.sugar,
                    fruitB.nutrition.protein * 10,
                    fruitB.nutrition.fat * 10,
                    fruitB.nutrition.carbs,
                ] : [0, 0, 0, 0, 0, 0],
                backgroundColor: 'rgba(255, 152, 0, 0.2)',
                borderColor: '#FF9800',
                borderWidth: 2,
                pointBackgroundColor: '#FF9800',
            },
        ],
    };

    const calBarData = {
        labels: fruitDatabase.map(f => f.name),
        datasets: [{
            label: 'Calories (per 100g)',
            data: fruitDatabase.map(f => f.calories),
            backgroundColor: fruitDatabase.map((_, i) =>
                `hsl(${(i * 360 / fruitDatabase.length)}, 70%, 60%)`
            ),
            borderRadius: 8,
        }],
    };

    const radarOptions = {
        scales: { r: { beginAtZero: true, max: 30, ticks: { stepSize: 10 } } },
        plugins: { legend: { position: 'bottom' } },
    };

    const barOptions = {
        plugins: { legend: { display: false } },
        scales: {
            x: { ticks: { maxRotation: 45 } },
            y: { beginAtZero: true },
        },
        responsive: true,
        maintainAspectRatio: false,
    };

    return (
        <div className="fruit-info-page">
            <div className="container">
                <h1 className="section-title animate-fade-up">Fruit Encyclopedia 🍇</h1>
                <p className="section-subtitle animate-fade-up">
                    Explore our database of 20+ fruits with nutrition facts, seasonal availability, and origin information.
                </p>

                {/* Search & Filters */}
                <div className="search-bar animate-fade-up" style={{ animationDelay: '0.1s' }}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search fruits by name or origin..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                        <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                            <X size={18} />
                        </button>
                    )}
                </div>

                {/* Season Filters */}
                <div className="filter-chips animate-fade-up" style={{ animationDelay: '0.15s' }}>
                    {ALL_SEASONS.map(s => (
                        <button
                            key={s}
                            className={`chip ${seasonFilter === s ? 'active' : ''}`}
                            onClick={() => setSeasonFilter(s)}
                        >
                            {s === 'Spring' ? '🌸' : s === 'Summer' ? '☀️' : s === 'Autumn' ? '🍂' : s === 'Winter' ? '❄️' : s === 'Year-round' ? '🌍' : '♾️'} {s}
                        </button>
                    ))}
                </div>

                {/* Fruit Grid */}
                {filtered.length > 0 ? (
                    <div className="fruit-grid animate-fade-in">
                        {filtered.map((fruit, i) => (
                            <div
                                key={fruit.id}
                                className="fruit-card-sm"
                                style={{ animationDelay: `${i * 0.05}s`, borderTop: `4px solid ${fruit.color}` }}
                                onClick={() => setSelectedFruit(fruit)}
                            >
                                <span className="emoji">{fruit.emoji}</span>
                                <div className="fruit-name">{fruit.name}</div>
                                <div className="fruit-season">{fruit.seasons.join(', ')}</div>
                                <div style={{ marginTop: 8, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '0.75rem', background: 'rgba(76,175,80,0.1)', color: 'var(--green-600)', padding: '2px 10px', borderRadius: 50, fontWeight: 600 }}>
                                        {fruit.calories} kcal
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-result">
                        <span className="no-result-emoji">🔍</span>
                        <p>No fruits found for "{search}". Try a different name.</p>
                    </div>
                )}

                {/* Nutrition Comparison Chart */}
                <div className="chart-container animate-fade-up" style={{ marginTop: 60 }}>
                    <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: 8 }}>Nutrition Comparison</h2>
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 24 }}>
                        Compare nutritional profiles across any two fruits
                    </p>
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 28, flexWrap: 'wrap' }}>
                        <select
                            value={compareA}
                            onChange={e => setCompareA(e.target.value)}
                            style={{ padding: '10px 20px', borderRadius: 12, border: '2px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-primary)', fontFamily: 'Inter', cursor: 'pointer' }}
                        >
                            {fruitDatabase.map(f => <option key={f.id}>{f.name}</option>)}
                        </select>
                        <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontWeight: 700 }}>vs</span>
                        <select
                            value={compareB}
                            onChange={e => setCompareB(e.target.value)}
                            style={{ padding: '10px 20px', borderRadius: 12, border: '2px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-primary)', fontFamily: 'Inter', cursor: 'pointer' }}
                        >
                            {fruitDatabase.map(f => <option key={f.id}>{f.name}</option>)}
                        </select>
                    </div>
                    <div style={{ maxWidth: 480, margin: '0 auto' }}>
                        <Radar data={radarData} options={radarOptions} />
                    </div>
                </div>

                {/* Calorie Bar Chart */}
                <div className="chart-container animate-fade-up">
                    <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: 24 }}>Calorie Comparison 🔥</h2>
                    <div style={{ height: 320 }}>
                        <Bar data={calBarData} options={barOptions} />
                    </div>
                </div>

                {/* Seasonal Table */}
                <div style={{ marginTop: 60, background: 'var(--bg-card)', borderRadius: 24, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--border-color)' }}>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>🗓️ Seasonal Availability Table</h2>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-card-alt)' }}>
                                    <th style={{ padding: '14px 20px', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Fruit</th>
                                    {['Spring 🌸', 'Summer ☀️', 'Autumn 🍂', 'Winter ❄️', 'Year-round 🌍'].map(s => (
                                        <th key={s} style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>{s}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {fruitDatabase.map((fruit, i) => (
                                    <tr key={fruit.id} style={{ borderTop: '1px solid var(--border-color)', background: i % 2 === 0 ? 'transparent' : 'var(--bg-card-alt)' }}>
                                        <td style={{ padding: '12px 20px', fontWeight: 600 }}>
                                            <span style={{ marginRight: 8 }}>{fruit.emoji}</span>{fruit.name}
                                        </td>
                                        {['Spring', 'Summer', 'Autumn', 'Winter', 'Year-round'].map(s => {
                                            const avail = fruit.seasons.some(fs => fs === s || fs === 'Year-round');
                                            return (
                                                <td key={s} style={{ padding: '12px 16px', textAlign: 'center' }}>
                                                    {avail ? (
                                                        <span style={{ color: 'var(--green-500)', fontSize: '1.1rem' }}>✓</span>
                                                    ) : (
                                                        <span style={{ color: 'var(--border-color)', fontSize: '1rem' }}>–</span>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Fruit Detail Modal */}
            {selectedFruit && (
                <div className="fruit-detail-modal" onClick={() => setSelectedFruit(null)}>
                    <div
                        className="fruit-detail-card"
                        onClick={e => e.stopPropagation()}
                        style={{ position: 'relative' }}
                    >
                        <button className="modal-close" onClick={() => setSelectedFruit(null)}>✕</button>
                        <div className="modal-header" style={{ borderTop: `6px solid ${selectedFruit.color}` }}>
                            <div style={{ fontSize: '4rem', marginBottom: 8 }}>{selectedFruit.emoji}</div>
                            <h2 style={{ fontSize: '2rem', fontWeight: 900 }}>{selectedFruit.name}</h2>
                            <div style={{ opacity: 0.8, fontStyle: 'italic', marginBottom: 12 }}>{selectedFruit.scientificName}</div>
                            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                                {selectedFruit.seasons.map(s => (
                                    <span key={s} className="badge badge-season">{s}</span>
                                ))}
                                <span className="badge badge-origin">📍 {selectedFruit.origin.split('(')[0].trim()}</span>
                            </div>
                        </div>
                        <div className="modal-body">
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Variety</div>
                                <div>{selectedFruit.variety}</div>
                            </div>
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Nutrition (per 100g)</div>
                                <div className="nutrition-grid">
                                    {[
                                        { label: 'Calories', value: selectedFruit.calories, unit: 'kcal' },
                                        { label: 'Vitamin C', value: `${selectedFruit.nutrition.vitamin_c}`, unit: 'mg' },
                                        { label: 'Fiber', value: `${selectedFruit.nutrition.fiber}`, unit: 'g' },
                                        { label: 'Sugar', value: `${selectedFruit.nutrition.sugar}`, unit: 'g' },
                                        { label: 'Protein', value: `${selectedFruit.nutrition.protein}`, unit: 'g' },
                                        { label: 'Carbs', value: `${selectedFruit.nutrition.carbs}`, unit: 'g' },
                                    ].map((n, i) => (
                                        <div key={i} className="nutrition-item">
                                            <div className="nutrition-value">{n.value}</div>
                                            <div className="nutrition-label">{n.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, marginBottom: 10, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Health Benefits</div>
                                <ul className="benefits-list">
                                    {selectedFruit.benefits.map((b, i) => (
                                        <li key={i}><span className="benefit-check">✓</span>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
