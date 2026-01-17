import React, { useState } from 'react';

const RideForm = () => {
  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    rideType: 'luxury-sedan',
    schedule: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.pickup || !formData.destination) {
      alert('Please enter both pickup and destination locations.');
      return;
    }
    const rideTypes = {
      'luxury-sedan': 'Luxury Sedan',
      suv: 'SUV',
      van: 'Van',
      executive: 'Executive'
    };
    alert(`Looking for ${rideTypes[formData.rideType]} ride from ${formData.pickup} to ${formData.destination}...\n\nThis is a demo. In a real app, this would connect to a ride-hailing API.`);
  };

  return (
    <section className="ride-form" id="ride">
      <h2 className="form-title">Where to?</h2>
      <form id="bookingForm" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="pickup"><i className="fas fa-map-marker-alt"></i> Pick-up Location</label>
            <input type="text" id="pickup" placeholder="Enter pickup address" required value={formData.pickup} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="destination"><i className="fas fa-flag-checkered"></i> Destination</label>
            <input type="text" id="destination" placeholder="Enter destination" required value={formData.destination} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="rideType"><i className="fas fa-car"></i> Ride Type</label>
            <select id="rideType" value={formData.rideType} onChange={handleChange}>
              <option value="economy">Economy</option>
              <option value="comfort">Comfort</option>
              <option value="premium">Premium</option>
              <option value="suv">SUV</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="schedule"><i className="fas fa-clock"></i> Schedule for later</label>
            <input type="datetime-local" id="schedule" value={formData.schedule} onChange={handleChange} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-accent btn-lg">Find a Ride</button>
        </div>
      </form>
    </section>
  );
};

export default RideForm;
