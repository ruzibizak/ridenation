import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Premium Safety',
      description: 'Advanced safety features, elite driver screening, and real-time ride tracking for ultimate peace of mind.'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Elite Drivers',
      description: 'Professional, uniformed drivers with extensive experience and impeccable service standards.'
    },
    {
      icon: 'fas fa-car',
      title: 'Luxury Fleet',
      description: 'Premium vehicles including luxury sedans, SUVs, and executive vans for every occasion.'
    },
    {
      icon: 'fas fa-headset',
      title: '24/7 Concierge Support',
      description: 'Personalized concierge service available round the clock to cater to your every need.'
    }
  ];

  return (
    <section className="services" id="safety">
      <div className="container">
        <h2 className="section-title">Why Choose Ride Nation</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
