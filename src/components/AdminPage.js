import React, { useState, useEffect } from 'react';

const AdminPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    type: '',
    color: '',
    price: '',
    image: null
  });

  const carTypes = [
    'TOYOTA', 'BENZ', 'VOLKSWAGEN', 'KIA', 'HYUNDAI', 'BYD', 'BMW',
    'RANGEROVER', 'HONDA', 'NISSAN', 'SUZUKI', 'MAZDA', 'SUBARU', 'FORD', 'TESLA'
  ];
  const [editingCar, setEditingCar] = useState(null);
  const [editFormData, setEditFormData] = useState({
    type: '',
    color: '',
    price: '',
    image: null
  });
  const [videos, setVideos] = useState([]);
  const [videoLoading, setVideoLoading] = useState(true);
  const [videoFormData, setVideoFormData] = useState({
    title: '',
    video: null
  });
  const [editingVideo, setEditingVideo] = useState(null);
  const [editVideoFormData, setEditVideoFormData] = useState({
    title: '',
    video: null
  });

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchCars = async () => {
    try {
      const response = await fetch(`${API_URL}/api/cars`);
      if (!response.ok) {
        throw new Error('Failed to fetch cars');
      }
      const data = await response.json();
      setCars(data);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setCars([]); // Ensure cars is an array even on error
    } finally {
      setLoading(false);
    }
  };

  const fetchVideos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/videos`);
      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setVideos([]); // Ensure videos is an array even on error
    } finally {
      setVideoLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
    fetchVideos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    window.location.reload();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    if (formData.type && formData.color && formData.price && formData.image) {
      try {
        const formDataToSend = new FormData();
        formDataToSend.append('type', formData.type);
        formDataToSend.append('color', formData.color);
        formDataToSend.append('price', formData.price);
        formDataToSend.append('image', formData.image);

        const response = await fetch(`${API_URL}/api/cars`, {
          method: 'POST',
          body: formDataToSend,
        });

        if (response.ok) {
          const newCar = await response.json();
          setCars([...cars, newCar]);
          setFormData({ type: '', color: '', price: '', image: null });
        } else {
          alert('Failed to add car');
        }
      } catch (error) {
        console.error('Error adding car:', error);
        alert('Error adding car');
      }
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleEditCar = (car) => {
    setEditingCar(car._id);
    setEditFormData({
      type: car.type,
      color: car.color,
      price: car.price,
      image: null
    });
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({ ...editFormData, [name]: value });
  };

  const handleEditFileChange = (e) => {
    const file = e.target.files[0];
    setEditFormData({ ...editFormData, image: file });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('type', editFormData.type);
      formDataToSend.append('color', editFormData.color);
      formDataToSend.append('price', editFormData.price);
      if (editFormData.image) {
        formDataToSend.append('image', editFormData.image);
      }

      const response = await fetch(`${API_URL}/api/cars/${editingCar}`, {
        method: 'PUT',
        body: formDataToSend,
      });

      if (response.ok) {
        const updatedCar = await response.json();
        setCars(cars.map(car => car._id === editingCar ? updatedCar : car));
        setEditingCar(null);
        setEditFormData({ type: '', color: '', price: '', image: null });
      } else {
        alert('Failed to update car');
      }
    } catch (error) {
      console.error('Error updating car:', error);
      alert('Error updating car');
    }
  };

  const handleCancelEdit = () => {
    setEditingCar(null);
    setEditFormData({ type: '', color: '', price: '', image: null });
  };

  const handleDeleteCar = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/cars/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setCars(cars.filter(car => car._id !== id));
      } else {
        alert('Failed to delete car');
      }
    } catch (error) {
      console.error('Error deleting car:', error);
      alert('Error deleting car');
    }
  };

  const handleVideoInputChange = (e) => {
    const { name, value } = e.target;
    setVideoFormData({ ...videoFormData, [name]: value });
  };

  const handleVideoFileChange = (e) => {
    const file = e.target.files[0];
    setVideoFormData({ ...videoFormData, video: file });
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    if (videoFormData.title && videoFormData.video) {
      try {
        const formDataToSend = new FormData();
        formDataToSend.append('title', videoFormData.title);
        formDataToSend.append('video', videoFormData.video);

        const response = await fetch(`${API_URL}/api/videos`, {
          method: 'POST',
          body: formDataToSend,
        });

        if (response.ok) {
          const newVideo = await response.json();
          setVideos([...videos, newVideo]);
          setVideoFormData({ title: '', video: null });
        } else {
          alert('Failed to add video');
        }
      } catch (error) {
        console.error('Error adding video:', error);
        alert('Error adding video');
      }
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleEditVideo = (video) => {
    setEditingVideo(video._id);
    setEditVideoFormData({
      title: video.title,
      video: null
    });
  };

  const handleEditVideoInputChange = (e) => {
    const { name, value } = e.target;
    setEditVideoFormData({ ...editVideoFormData, [name]: value });
  };

  const handleEditVideoFileChange = (e) => {
    const file = e.target.files[0];
    setEditVideoFormData({ ...editVideoFormData, video: file });
  };

  const handleEditVideoSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', editVideoFormData.title);
      if (editVideoFormData.video) {
        formDataToSend.append('video', editVideoFormData.video);
      }

      const response = await fetch(`${API_URL}/api/videos/${editingVideo}`, {
        method: 'PUT',
        body: formDataToSend,
      });

      if (response.ok) {
        const updatedVideo = await response.json();
        setVideos(videos.map(video => video._id === editingVideo ? updatedVideo : video));
        setEditingVideo(null);
        setEditVideoFormData({ title: '', video: null });
      } else {
        alert('Failed to update video');
      }
    } catch (error) {
      console.error('Error updating video:', error);
      alert('Error updating video');
    }
  };

  const handleCancelEditVideo = () => {
    setEditingVideo(null);
    setEditVideoFormData({ title: '', video: null });
  };

  const handleDeleteVideo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/videos/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setVideos(videos.filter(video => video._id !== id));
      } else {
        alert('Failed to delete video');
      }
    } catch (error) {
      console.error('Error deleting video:', error);
      alert('Error deleting video');
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="header-content">
          <h1>Ride Nation Admin Dashboard</h1>
          <p>Manage your car rental platform efficiently</p>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main">


        <section className="fleet-management">
          <h2>Fleet Management</h2>
          <div className="fleet-content">
            <div className="add-car-form">
              <h3>Add New Car to Fleet</h3>
              <form onSubmit={handleAddCar}>
                <div className="form-row">
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                    style={{
                      flex: 1,
                      padding: '12px',
                      border: '2px solid #e1e8ed',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                      transition: 'border-color 0.3s ease',
                      backgroundColor: 'white',
                      color: 'black'
                    }}
                  >
                    <option value="">All Types</option>
                    {carTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    name="color"
                    placeholder="Color"
                    value={formData.color}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-row">
                  <input
                    type="text"
                    name="price"
                    placeholder="Price (e.g., $50/day)"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                  />
                </div>
                <button type="submit" className="submit-btn">Add Car</button>
              </form>
            </div>

            <div className="current-fleet">
              <h3>Current Fleet ({cars.length} cars)</h3>
              {loading ? (
                <p>Loading cars...</p>
              ) : cars.length === 0 ? (
                <p>No cars added yet. Add your first car above!</p>
              ) : (
                <div className="cars-grid">
                  {cars.map(car => (
                    <div key={car._id} className="car-card">
                      {editingCar === car._id ? (
                        <div className="edit-form">
                          <form onSubmit={handleEditSubmit}>
                            <div className="form-row">
                              <select
                                name="type"
                                value={editFormData.type}
                                onChange={handleEditInputChange}
                                required
                                style={{
                                  flex: 1,
                                  padding: '12px',
                                  border: '2px solid #e1e8ed',
                                  borderRadius: '8px',
                                  fontSize: '1rem',
                                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                                  transition: 'border-color 0.3s ease',
                                  backgroundColor: 'white',
                                  color: 'black'
                                }}
                              >
                                <option value="">Select Car Type</option>
                                {carTypes.map(type => (
                                  <option key={type} value={type}>{type}</option>
                                ))}
                              </select>
                              <input
                                type="text"
                                name="color"
                                placeholder="Color"
                                value={editFormData.color}
                                onChange={handleEditInputChange}
                                required
                              />
                            </div>
                            <div className="form-row">
                              <input
                                type="text"
                                name="price"
                                placeholder="Price"
                                value={editFormData.price}
                                onChange={handleEditInputChange}
                                required
                              />
                              <input
                                type="file"
                                name="image"
                                accept="image/*"
                                onChange={handleEditFileChange}
                              />
                            </div>
                            <div className="edit-buttons">
                              <button type="submit" className="update-btn">Update</button>
                              <button type="button" onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                            </div>
                          </form>
                        </div>
                      ) : (
                        <>
                          <img src={`${API_URL}${car.image}`} alt={car.type} className="car-image" />
                          <div className="car-info">
                            <h4>{car.type}</h4>
                            <p><strong>Color:</strong> {car.color}</p>
                            <p><strong>Price:</strong> {car.price}</p>
                          </div>
                          <div className="car-actions">
                            <button onClick={() => handleEditCar(car)} className="edit-btn">Edit</button>
                            <button onClick={() => handleDeleteCar(car._id)} className="delete-btn">Delete</button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="video-management">
          <h2>Video Management</h2>
          <div className="video-content">
            <div className="add-video-form">
              <h3>Add New Video</h3>
              <form onSubmit={handleAddVideo}>
                <div className="form-row">
                  <input
                    type="text"
                    name="title"
                    placeholder="Video Title"
                    value={videoFormData.title}
                    onChange={handleVideoInputChange}
                    required
                  />
                  <input
                    type="file"
                    name="video"
                    accept="video/*"
                    onChange={handleVideoFileChange}
                    required
                  />
                </div>
                <button type="submit" className="submit-btn">Add Video</button>
              </form>
            </div>

            <div className="current-videos">
              <h3>Current Videos ({videos.length} videos)</h3>
              {videoLoading ? (
                <p>Loading videos...</p>
              ) : videos.length === 0 ? (
                <p>No videos added yet. Add your first video above!</p>
              ) : (
                <div className="videos-grid">
                  {videos.map(video => (
                    <div key={video._id} className="video-card">
                      {editingVideo === video._id ? (
                        <div className="edit-form">
                          <form onSubmit={handleEditVideoSubmit}>
                            <div className="form-row">
                              <input
                                type="text"
                                name="title"
                                placeholder="Video Title"
                                value={editVideoFormData.title}
                                onChange={handleEditVideoInputChange}
                                required
                              />
                              <input
                                type="file"
                                name="video"
                                accept="video/*"
                                onChange={handleEditVideoFileChange}
                              />
                            </div>
                            <div className="edit-buttons">
                              <button type="submit" className="update-btn">Update</button>
                              <button type="button" onClick={handleCancelEditVideo} className="cancel-btn">Cancel</button>
                            </div>
                          </form>
                        </div>
                      ) : (
                        <>
                          <video src={`${API_URL}${video.video}`} controls className="video-player" />
                          <div className="video-info">
                            <h4>{video.title}</h4>
                          </div>
                          <div className="video-actions">
                            <button onClick={() => handleEditVideo(video)} className="edit-btn">Edit</button>
                            <button onClick={() => handleDeleteVideo(video._id)} className="delete-btn">Delete</button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .admin-page {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          color: #333;
        }

        .admin-header {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 0;
          box-shadow: 0 2px 20px rgba(0,0,0,0.1);
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-header h1 {
          margin: 0;
          color: #2c3e50;
          font-size: 2.5rem;
          font-weight: 700;
        }

        .admin-header p {
          margin: 5px 0 0 0;
          color: #7f8c8d;
          font-size: 1.1rem;
        }

        .logout-btn {
          background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(231, 76, 60, 0.3);
        }

        .logout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
        }

        .admin-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .quick-actions, .fleet-management {
          margin-bottom: 50px;
        }

        .quick-actions h2, .fleet-management h2 {
          color: white;
          font-size: 2rem;
          margin-bottom: 30px;
          text-align: center;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .action-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .action-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.2);
        }

        .action-card h3 {
          margin: 0 0 10px 0;
          color: #2c3e50;
          font-size: 1.3rem;
        }

        .action-card p {
          color: #7f8c8d;
          margin: 0 0 20px 0;
          line-height: 1.5;
        }

        .action-btn {
          background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          width: 100%;
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(52, 152, 219, 0.4);
        }

        .fleet-content, .video-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
        }

        .add-car-form, .current-fleet, .add-video-form, .current-videos {
          background: rgba(255, 255, 255, 0.95);
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
          backdrop-filter: blur(10px);
        }

        .add-car-form h3, .current-fleet h3, .add-video-form h3, .current-videos h3 {
          margin: 0 0 25px 0;
          color: #2c3e50;
          font-size: 1.5rem;
        }

        .form-row {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
        }

        .form-row input {
          flex: 1;
          padding: 12px;
          border: 2px solid #e1e8ed;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .form-row input:focus {
          outline: none;
          border-color: #3498db;
        }

        .form-row select option {
          color: black;
          background-color: white;
        }

        .submit-btn {
          background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s ease;
          width: 100%;
          margin-top: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(39, 174, 96, 0.4);
        }

        .cars-grid, .videos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .car-card, .video-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
          border: 1px solid #e1e8ed;
        }

        .car-card:hover, .video-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        .car-image, .video-player {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .car-info, .video-info {
          padding: 20px;
        }

        .car-info h4, .video-info h4 {
          margin: 0 0 10px 0;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .car-info p {
          margin: 5px 0;
          color: #7f8c8d;
        }

        .delete-btn {
          background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 30px;
          cursor: pointer;
          font-weight: 800;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          margin: 10px 20px 20px 20px;
          box-shadow: 0 6px 15px rgba(39, 174, 96, 0.4);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .delete-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(39, 174, 96, 0.5);
        }

        .edit-form {
          padding: 20px;
        }

        .edit-buttons {
          display: flex;
          gap: 10px;
          margin-top: 15px;
        }

        .update-btn {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          flex: 1;
        }

        .update-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(243, 156, 18, 0.4);
        }

        .cancel-btn {
          background: linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          flex: 1;
        }

        .cancel-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(149, 165, 166, 0.4);
        }

        .edit-btn {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          margin: 10px 10px 10px 20px;
        }

        .edit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(243, 156, 18, 0.4);
        }

        .car-actions, .video-actions {
          display: flex;
          justify-content: space-between;
          padding: 10px 20px;
        }

        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }

          .admin-header h1 {
            font-size: 2rem;
          }

          .fleet-content, .video-content {
            grid-template-columns: 1fr;
          }

          .actions-grid {
            grid-template-columns: 1fr;
          }

          .form-row {
            flex-direction: column;
          }

          .cars-grid, .videos-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminPage;
