import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="ayan-home-stage">
      {/* Animated Pink, Light Blue & White Orbs */}
      <span className="ayan-orb ayan-orb-pink"></span>
      <span className="ayan-orb ayan-orb-blue"></span>
      <span className="ayan-orb ayan-orb-white"></span>

      <div className="ayan-home-wrapper">
        {/* Top Bar */}
        <header className="ayan-topbar">
          <span className="ayan-brand-tag">Ayan Aly</span>
          <div className="ayan-nav-group">
            <Link to="/signup" className="ayan-nav-btn">
              Signup
            </Link>
            <button type="button" onClick={handleLogout} className="ayan-logout-btn">
              Log out
            </button>
          </div>
        </header>

        {/* Main Hero Card */}
        <main className="ayan-hero-box">
          <span className="ayan-pill">Welcome</span>
          <h1 className="ayan-main-heading">HI THIS IS ME AYAN ALY 🩵</h1>
          <p className="ayan-subtext">
            Glad to have you here. Explore the workspace or switch routes anytime.
          </p>
        </main>
      </div>
    </div>
  );
}

export default Home;