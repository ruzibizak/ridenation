import React, { useState } from 'react';
import { Send, MessageCircle, Instagram, Music, MapPin, Mail, User } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappNumber = '+250785017491';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const instagramUrl = 'https://www.instagram.com/ridenations?igsh=azlvcmc0cHk2bDhy&utm_source=qr';
  const tiktokUrl = 'https://www.tiktok.com/@ride_nation?_r=1&_t=ZM-92jmALqL8uG';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (

      <section className="contact-section" id="contact">
        {/* Animated background elements */}
        <div className="contact-bg-elements">
          <div className="contact-bg-element-1"></div>
          <div className="contact-bg-element-2"></div>
        </div>

        <div className="contact-container">
          {/* Header */}
          <div className="contact-header">
            <h2 className="contact-title">Get In Touch</h2>
            <p className="contact-subtitle">
              Ready to ride with us? Drop us a message or connect through your favorite platform
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-card">
              <h3 className="contact-form-title">
                <Send className="contact-form-title-icon" />
                Send us a Message
              </h3>
              <div className="contact-form-fields">
                <div className="contact-field">
                  <label htmlFor="name" className="contact-label">Your Name</label>
                  <div className="contact-input-wrapper">
                    <User className="contact-icon" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-input"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="email" className="contact-label">Email Address</label>
                  <div className="contact-input-wrapper">
                    <Mail className="contact-icon" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-input"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="message" className="contact-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="contact-textarea"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="contact-submit-btn"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="contact-submit-icon" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="contact-info-cards">
              {/* WhatsApp Card */}
              <div className="contact-card whatsapp">
                <div className="contact-card-content">
                  <div className="contact-card-icon-wrapper">
                    <MessageCircle className="contact-card-icon" />
                  </div>
                  <div className="contact-card-text">
                    <h3 className="contact-card-title">WhatsApp</h3>
                    <p className="contact-card-description">Chat with us directly for instant responses</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-card-link"
                    >
                      <MessageCircle className="contact-link-icon" />
                      Message Us
                    </a>
                  </div>
                </div>
              </div>



              {/* Social Media Card */}
              <div className="contact-card social">
                <h3 className="contact-card-title">Follow Our Journey</h3>
                <p className="contact-card-description">Stay updated with our latest adventures</p>
                <div className="contact-social-links">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link instagram"
                  >
                    <Instagram className="contact-social-icon" />
                    Instagram
                  </a>
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link tiktok"
                  >
                    <Music className="contact-social-icon" />
                    TikTok
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="contact-card location">
                <div className="contact-card-content">
                  <div className="contact-card-icon-wrapper">
                    <MapPin className="contact-card-icon" />
                  </div>
                  <div className="contact-card-text">
                    <h3 className="contact-card-title">Our Location</h3>
                    <p className="contact-card-description">Find us in the heart of Rwanda</p>
                    <p className="contact-location-text">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default Contact;