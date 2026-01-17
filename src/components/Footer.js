import React from 'react';

const Footer = () => {
  const services = ['Ride', 'Drive', 'Eat', 'Business', 'Freight'];
  const company = ['About Us', 'Careers', 'Blog', 'Press', 'Brand Guidelines'];
  const support = ['Help Center', 'Safety', 'COVID-19 Response', 'Accessibility', 'Contact Us'];

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Ride Nation</h3>
            <p>Your reliable ride-hailing service. Available 24/7 in multiple cities.</p>
            <div className="social-icons">
              <button><i className="fab fa-facebook-f"></i></button>
              <button><i className="fab fa-twitter"></i></button>
              <button><i className="fab fa-instagram"></i></button>
              <button><i className="fab fa-linkedin-in"></i></button>
            </div>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              {services.map((item, index) => (
                <li key={index}><button>{item}</button></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              {company.map((item, index) => (
                <li key={index}><button>{item}</button></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              {support.map((item, index) => (
                <li key={index}><button>{item}</button></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2025 Ride Nation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
