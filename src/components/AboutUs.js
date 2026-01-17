import React, { useState, useEffect } from 'react';

const AboutUs = () => {
  const [features, setFeatures] = useState([
    {
      icon: 'fas fa-crown',
      title: 'Premier Luxury Service',
      description: 'Rwanda\'s leading luxury transportation service, dedicated to providing exceptional mobility solutions across the country.'
    },
    {
      icon: 'fas fa-microchip',
      title: 'Cutting-Edge Technology',
      description: 'We combine advanced technology with unparalleled service excellence to ensure every journey is memorable and seamless.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Safety & Reliability',
      description: 'Our commitment to safety, comfort, and reliability has made us the trusted choice for discerning travelers and businesses.'
    },
    {
      icon: 'fas fa-car-side',
      title: 'Premium Fleet',
      description: 'A fleet of premium vehicles and a team of professional drivers to cater to all your transportation needs with elegance.'
    }
  ]);

  const [isAdmin, setIsAdmin] = useState(false);
  const [editingFeature, setEditingFeature] = useState(null);
  const [newFeature, setNewFeature] = useState({
    icon: 'fas fa-star',
    title: '',
    description: ''
  });
  const [editForm, setEditForm] = useState({
    icon: '',
    title: '',
    description: ''
  });

  const availableIcons = [
    'fas fa-crown', 'fas fa-microchip', 'fas fa-shield-alt', 'fas fa-car-side',
    'fas fa-star', 'fas fa-heart', 'fas fa-globe', 'fas fa-users',
    'fas fa-clock', 'fas fa-map-marker-alt', 'fas fa-phone', 'fas fa-envelope',
    'fas fa-award', 'fas fa-trophy', 'fas fa-gem', 'fas fa-bolt',
    'fas fa-leaf', 'fas fa-sun', 'fas fa-moon', 'fas fa-cloud'
  ];

  useEffect(() => {
    setIsAdmin(localStorage.getItem('isAdminLoggedIn') === 'true');
  }, []);

  const handleAddFeature = () => {
    if (newFeature.title && newFeature.description) {
      setFeatures([...features, { ...newFeature }]);
      setNewFeature({ icon: 'fas fa-star', title: '', description: '' });
    }
  };

  const handleEditFeature = (index) => {
    setEditingFeature(index);
    setEditForm(features[index]);
  };

  const handleUpdateFeature = () => {
    const updatedFeatures = [...features];
    updatedFeatures[editingFeature] = editForm;
    setFeatures(updatedFeatures);
    setEditingFeature(null);
    setEditForm({ icon: '', title: '', description: '' });
  };

  const handleDeleteFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleCancelEdit = () => {
    setEditingFeature(null);
    setEditForm({ icon: '', title: '', description: '' });
  };

  return (
    <section className="about-us" id="about">
      <div className="container">
        <h2 className="section-title">About Ride Nation</h2>
        
        {isAdmin && (
          <div className="admin-controls">
            <h3>Manage About Us Features</h3>
            <div className="add-feature-form">
              <h4>Add New Feature</h4>
              <div className="form-row">
                <select
                  value={newFeature.icon}
                  onChange={(e) => setNewFeature({ ...newFeature, icon: e.target.value })}
                >
                  {availableIcons.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Feature Title"
                  value={newFeature.title}
                  onChange={(e) => setNewFeature({ ...newFeature, title: e.target.value })}
                />
              </div>
              <textarea
                placeholder="Feature Description"
                value={newFeature.description}
                onChange={(e) => setNewFeature({ ...newFeature, description: e.target.value })}
                rows="3"
              />
              <button onClick={handleAddFeature} className="btn btn-primary">Add Feature</button>
            </div>
          </div>
        )}

        <div className="about-intro">
          <p className="about-description">
            Founded with a vision to elevate the standard of travel, Ride Nation offers premium transportation across Rwanda.
            Enjoy comfort, safety, and elegance with our elite fleet and professional drivers.
          </p>
        </div>
        
        <div className="about-features">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              {isAdmin && editingFeature === index ? (
                <div className="edit-feature-form">
                  <div className="form-row">
                    <select
                      value={editForm.icon}
                      onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                    >
                      {availableIcons.map(icon => (
                        <option key={icon} value={icon}>{icon}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    />
                  </div>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows="3"
                  />
                  <div className="edit-buttons">
                    <button onClick={handleUpdateFeature} className="btn btn-green">Update</button>
                    <button onClick={handleCancelEdit} className="btn btn-outline">Cancel</button>
                    <button onClick={() => handleDeleteFeature(index)} className="btn btn-accent">Delete</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="feature-icon">
                    <i className={feature.icon}></i>
                    {isAdmin && (
                      <button onClick={() => handleEditFeature(index)} className="edit-feature-btn">
                        <i className="fas fa-edit"></i>
                      </button>
                    )}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .admin-controls {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 30px;
          backdrop-filter: blur(10px);
        }

        .admin-controls h3 {
          color: white;
          margin-bottom: 20px;
          text-align: center;
        }

        .add-feature-form {
          background: rgba(0, 0, 0, 0.3);
          padding: 20px;
          border-radius: 8px;
        }

        .add-feature-form h4 {
          color: var(--primary);
          margin-bottom: 15px;
        }

        .add-feature-form select,
        .add-feature-form input,
        .add-feature-form textarea {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-family: inherit;
        }

        .add-feature-form select option {
          background: var(--dark);
          color: white;
        }

        .add-feature-form input::placeholder,
        .add-feature-form textarea::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .form-row {
          display: flex;
          gap: 10px;
        }

        .form-row select,
        .form-row input {
          flex: 1;
        }

        .edit-feature-form {
          background: rgba(0, 0, 0, 0.5);
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 15px;
        }

        .edit-feature-form select,
        .edit-feature-form input,
        .edit-feature-form textarea {
          width: 100%;
          padding: 8px;
          margin-bottom: 10px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-family: inherit;
        }

        .edit-feature-form select option {
          background: var(--dark);
          color: white;
        }

        .edit-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .edit-buttons .btn {
          padding: 6px 12px;
          font-size: 0.8rem;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }

        .edit-feature-btn {
          position: absolute;
          top: 5px;
          right: 5px;
          background: var(--primary);
          color: white;
          border: none;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .feature-card:hover .edit-feature-btn {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .form-row {
            flex-direction: column;
          }
          
          .edit-buttons {
            justify-content: center;
          }
          
          .edit-buttons .btn {
            flex: 1;
            min-width: 80px;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
