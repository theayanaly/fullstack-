import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
    const navigate = useNavigate();

    const handleLogout = () => {
      
        navigate('/');
    };

    return (
        <div className="home-stage">
            
            <span className="h-orb h-orb-pink"></span>
            <span className="h-orb h-orb-blue"></span>
            <span className="h-orb h-orb-white"></span>

            <div className="home-shell">
                {/* Top Navigation Bar */}
                <nav className="home-navbar">
                    <div className="home-brand">
                        <span className="brand-dot"></span>
                        <span className="brand-text">MyWorkspace</span>
                    </div>

                    <div className="home-nav-actions">
                        <Link to="/signup" className="nav-pill-link">
                            Signup
                        </Link>
                        <button type="button" onClick={handleLogout} className="btn-logout-anim">
                            Log out
                        </button>
                    </div>
                </nav>

                {/* Main Hero & Cards */}
                <main className="home-content">
                    <div className="home-hero-card">
                        <span className="home-badge">Authenticated</span>
                        <h1 className="home-title">Welcome to Home</h1>
                        <p className="home-subtitle">
                            You have successfully signed in. Everything is connected and ready to go.
                        </p>
                    </div>

                    <div className="home-grid">
                        <div className="info-card">
                            <div className="info-tag pink-tag">Account</div>
                            <h3>Profile & Access</h3>
                            <p>Manage your session, check status, or switch accounts anytime.</p>
                        </div>

                        <div className="info-card">
                            <div className="info-tag blue-tag">Services</div>
                            <h3>API & Dashboard</h3>
                            <p>Connected to your backend service on port <code>30081</code>.</p>
                        </div>

                        <div className="info-card">
                            <div className="info-tag mix-tag">Security</div>
                            <h3>Session Control</h3>
                            <p>Click Log out above whenever you want to return to the Sign-In screen.</p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Home;