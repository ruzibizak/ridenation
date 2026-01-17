import React, { useState, useEffect, useCallback } from 'react';

const Gallery = () => {
  const [videos, setVideos] = useState([]);
  const [videoLoading, setVideoLoading] = useState(true);
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchVideos = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/videos`);
      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setVideos([]);
    } finally {
      setVideoLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">🎬 Ride Nation Experience Videos</h2>

        <div className="gallery-videos">
          <h3>🎥 Premium Ride Experience</h3>
          {videoLoading ? (
            <p>Loading videos...</p>
          ) : videos.length === 0 ? (
            <p>No experience videos available yet.</p>
          ) : (
            <div className="videos-grid">
              {videos.map((video) => (
                <div key={video._id} className="video-item">
                  <video 
                    controls 
                    width="100%" 
                    height="auto"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={`${API_URL}${video.video}`} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="video-info">
                    <h4>{video.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
