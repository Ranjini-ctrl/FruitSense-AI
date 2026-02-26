import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Image, Zap, RefreshCw } from 'lucide-react';
import { useTensorFlow } from '../hooks/useTensorFlow';

export default function Scan() {
    const navigate = useNavigate();
    const { predict, loadModel, modelLoaded, loading } = useTensorFlow();
    const [activeTab, setActiveTab] = useState('upload');
    const [imageFile, setImageFile] = useState(null);
    const [imageURL, setImageURL] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [cameraActive, setCameraActive] = useState(false);
    const [cameraError, setCameraError] = useState(null);
    const [detecting, setDetecting] = useState(false);
    const [modelStatus, setModelStatus] = useState('');

    const videoRef = useRef(null);
    const imgRef = useRef(null);
    const streamRef = useRef(null);

    // Preload model on mount
    useEffect(() => {
        setModelStatus('Loading AI model...');
        loadModel().then(() => setModelStatus('AI model ready ✓')).catch(() => setModelStatus('Model will load on detect'));
    }, [loadModel]);

    // Start camera
    const startCamera = useCallback(async () => {
        setCameraError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setCameraActive(true);
            }
        } catch (err) {
            setCameraError('Camera access denied. Please allow camera permissions or use upload instead.');
        }
    }, []);

    // Stop camera
    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(t => t.stop());
            streamRef.current = null;
        }
        setCameraActive(false);
    }, []);

    // Switch tabs
    const handleTab = (tab) => {
        setActiveTab(tab);
        if (tab === 'camera') {
            setTimeout(startCamera, 100);
        } else {
            stopCamera();
        }
    };

    // Cleanup on unmount
    useEffect(() => () => stopCamera(), [stopCamera]);

    // Handle file drop/select
    const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) return;
        setImageFile(file);
        const url = URL.createObjectURL(file);
        setImageURL(url);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleFile(e.dataTransfer.files[0]);
    };
    const handleInputChange = (e) => handleFile(e.target.files[0]);

    // Capture frame from camera
    const captureFrame = () => {
        if (!videoRef.current) return;
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
        canvas.toBlob((blob) => handleFile(new File([blob], 'capture.jpg', { type: 'image/jpeg' })));
        stopCamera();
        setActiveTab('upload');
    };

    // Run detection
    const handleDetect = async () => {
        if (!imgRef.current) return;
        setDetecting(true);
        try {
            const result = await predict(imgRef.current);
            navigate('/results', { state: { result, imageURL } });
        } catch (err) {
            console.error(err);
            setDetecting(false);
        }
    };

    return (
        <div className="scan-page">
            {detecting && (
                <div className="loading-overlay">
                    <div className="loading-card">
                        <div className="spinner"></div>
                        <div className="loading-text">🧠 AI is analyzing your fruit...</div>
                        <div className="loading-sub">Running MobileNet CNN inference in your browser</div>
                    </div>
                </div>
            )}

            <div className="container">
                <div className="scan-container">
                    <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
                        <h1 className="section-title" style={{ textAlign: 'center' }}>Scan Your Fruit 📸</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Use your camera for instant detection or upload an image file. Our AI identifies fruits in seconds.
                        </p>
                        {modelStatus && (
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                background: modelLoaded ? 'rgba(76,175,80,0.1)' : 'rgba(255,193,7,0.1)',
                                border: `1px solid ${modelLoaded ? 'rgba(76,175,80,0.3)' : 'rgba(255,193,7,0.3)'}`,
                                color: modelLoaded ? 'var(--green-600)' : '#F59E0B',
                                padding: '6px 16px', borderRadius: 50, fontSize: '0.85rem', fontWeight: 600, marginTop: 12
                            }}>
                                {modelLoaded ? '✓' : '⏳'} {modelStatus}
                            </div>
                        )}
                    </div>

                    {/* Tabs */}
                    <div className="scan-tabs animate-fade-up" style={{ animationDelay: '0.1s' }}>
                        <button
                            className={`scan-tab ${activeTab === 'upload' ? 'active' : ''}`}
                            onClick={() => handleTab('upload')}
                        >
                            <Upload size={18} /> Upload Image
                        </button>
                        <button
                            className={`scan-tab ${activeTab === 'camera' ? 'active' : ''}`}
                            onClick={() => handleTab('camera')}
                        >
                            <Camera size={18} /> Live Camera
                        </button>
                    </div>

                    {/* Camera Tab */}
                    {activeTab === 'camera' && (
                        <div className="animate-fade-in">
                            {cameraError ? (
                                <div style={{
                                    background: 'rgba(244,67,54,0.08)', border: '1px solid rgba(244,67,54,0.3)',
                                    borderRadius: 20, padding: 32, textAlign: 'center', color: 'var(--red-500)'
                                }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📷</div>
                                    <p>{cameraError}</p>
                                    <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={startCamera}>
                                        <RefreshCw size={16} /> Try Again
                                    </button>
                                </div>
                            ) : (
                                <div className="camera-container">
                                    <video ref={videoRef} className="camera-preview" autoPlay playsInline muted />
                                    <div className="camera-overlay">
                                        <div className="camera-frame" />
                                    </div>
                                </div>
                            )}
                            {cameraActive && (
                                <div className="scan-actions">
                                    <button className="btn btn-primary" onClick={captureFrame}>
                                        📸 Capture Photo
                                    </button>
                                    <button className="btn btn-secondary" onClick={stopCamera}>
                                        ✕ Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Upload Tab */}
                    {activeTab === 'upload' && !imageURL && (
                        <div
                            className={`drop-zone animate-fade-in ${dragOver ? 'drag-over' : ''}`}
                            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                            onDragLeave={() => setDragOver(false)}
                            onDrop={handleDrop}
                        >
                            <input type="file" accept="image/*" onChange={handleInputChange} />
                            <div className="drop-zone-icon">
                                {dragOver ? '📂' : '🖼️'}
                            </div>
                            <div className="drop-zone-text">
                                {dragOver ? 'Drop it here!' : 'Drag & Drop your fruit image'}
                            </div>
                            <div className="drop-zone-sub">or click to browse files · JPG, PNG, WEBP supported</div>
                            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    <Image size={14} /> Max 10MB
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    <Zap size={14} /> Instant detection
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Preview + Detect */}
                    {imageURL && (
                        <div className="animate-fade-in">
                            <div className="preview-container">
                                <img
                                    ref={imgRef}
                                    src={imageURL}
                                    alt="Uploaded fruit"
                                    className="preview-image"
                                    crossOrigin="anonymous"
                                />
                            </div>
                            <div className="scan-actions">
                                <button
                                    className="btn btn-primary"
                                    onClick={handleDetect}
                                    disabled={detecting}
                                    style={{ fontSize: '1.05rem', padding: '14px 36px' }}
                                >
                                    <Zap size={18} /> {detecting ? 'Detecting...' : 'Detect Fruit'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => { setImageURL(null); setImageFile(null); }}
                                >
                                    <RefreshCw size={16} /> Choose Different
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Tips */}
                    <div style={{
                        background: 'var(--bg-card)', borderRadius: 20, padding: '24px 28px',
                        marginTop: 32, border: '1px solid var(--border-color)', display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16
                    }}>
                        {[
                            { emoji: '💡', tip: 'Good lighting improves accuracy' },
                            { emoji: '🎯', tip: 'Center the fruit in frame' },
                            { emoji: '📏', tip: 'Fill at least 50% of the image' },
                            { emoji: '🧹', tip: 'Clean background works best' },
                        ].map((t, i) => (
                            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                <span style={{ fontSize: '1.4rem' }}>{t.emoji}</span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.tip}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
