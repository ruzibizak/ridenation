import React from 'react';

const AppDownload = () => {
  return (
    <section className="app-download">
      <div className="container">
        <h2 className="section-title">Get the QuickRide App</h2>
        <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 20px' }}>Download our app for a faster booking experience, ride tracking, and exclusive offers.</p>
        <div className="app-buttons">
          <a href="#" className="app-btn">
            <i className="fab fa-apple" style={{ fontSize: '1.8rem' }}></i>
            <div>
              <div style={{ fontSize: '0.8rem' }}>Download on the</div>
              <div style={{ fontSize: '1.2rem' }}>App Store</div>
            </div>
          </a>
          <a href="#" className="app-btn">
            <i className="fab fa-google-play" style={{ fontSize: '1.8rem' }}></i>
            <div>
              <div style={{ fontSize: '0.8rem' }}>Get it on</div>
              <div style={{ fontSize: '1.2rem' }}>Google Play</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
