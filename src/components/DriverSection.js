import React from 'react';

const DriverSection = () => {
  const benefits = [
    'Competitive earnings',
    'Flexible schedule',
    'Weekly payments',
    '24/7 support'
  ];

  return (
    <section className="driver-section" id="drive">
      <div className="container">
        <div className="driver-content">
          <div className="driver-text">
            <h2 className="section-title">Drive with QuickRide</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Earn money on your schedule with flexible driving opportunities.</p>
            <ul style={{ listStyle: 'none', marginBottom: '30px' }}>
              {benefits.map((benefit, index) => (
                <li key={index} style={{ marginBottom: '10px' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--accent)', marginRight: '10px' }}></i> {benefit}
                </li>
              ))}
            </ul>
            <button className="btn btn-primary btn-lg">Become a Driver</button>
          </div>
          <div className="driver-image">
            <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <i className="fas fa-car" style={{ fontSize: '4rem', marginBottom: '20px' }}></i>
                <p>Drive with Ride Nation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverSection;
