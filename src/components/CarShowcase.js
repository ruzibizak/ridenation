import React from 'react';

const CarShowcase = () => {
  const [cars, setCars] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [filteredCars, setFilteredCars] = React.useState([]);
  const [searchName, setSearchName] = React.useState('');
  const [minPrice, setMinPrice] = React.useState('');
  const [maxPrice, setMaxPrice] = React.useState('');
  const [selectedType, setSelectedType] = React.useState('');

  const carTypes = [
    'TOYOTA', 'BENZ', 'VOLKSWAGEN', 'KIA', 'HYUNDAI', 'BYD', 'BMW',
    'RANGEROVER', 'HONDA', 'NISSAN', 'SUZUKI', 'MAZDA', 'SUBARU', 'FORD', 'TESLA'
  ];

  React.useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cars');
        if (!response.ok) {
          throw new Error('Failed to fetch cars');
        }
        const data = await response.json();
        setCars(data);
        setFilteredCars(data);
      } catch (error) {
        console.error('Error fetching cars:', error);
        setCars([]); // Ensure cars is an array even on error
        setFilteredCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  React.useEffect(() => {
    let filtered = cars;

    if (searchName) {
      filtered = filtered.filter(car =>
        car.type.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (selectedType) {
      filtered = filtered.filter(car => car.type === selectedType);
    }

    if (minPrice) {
      const min = parseFloat(minPrice);
      filtered = filtered.filter(car => {
        const price = parseFloat(car.price.replace(/[^0-9.-]+/g, ''));
        return price >= min;
      });
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      filtered = filtered.filter(car => {
        const price = parseFloat(car.price.replace(/[^0-9.-]+/g, ''));
        return price <= max;
      });
    }

    setFilteredCars(filtered);
  }, [cars, searchName, selectedType, minPrice, maxPrice]);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%);
          min-height: 100vh;
          padding: 40px 0;
        }

        .car-showcase {
          width: 100%;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .section-title {
          text-align: center;
          font-size: 3rem;
          color: #ffffff;
          margin-bottom: 50px;
          text-transform: uppercase;
          letter-spacing: 2px;
          text-shadow: 0 0 20px rgba(255,255,255,0.3);
          animation: fadeInDown 0.8s ease-out;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 30px;
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .car-card {
          background: linear-gradient(145deg, #1e1e1e 0%, #2a2a2a 100%);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          border: 1px solid #333;
          transition: all 0.4s ease;
          animation: slideUp 0.6s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .car-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.7);
          border-color: #555;
        }

        .car-image {
          width: 100%;
          height: 220px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .car-card:hover .car-image {
          transform: scale(1.1);
        }

        .car-details {
          padding: 25px;
        }

        .car-details h3 {
          font-size: 1.5rem;
          color: #ffffff;
          margin-bottom: 10px;
          font-weight: 700;
        }

        .car-details p {
          color: #b0b0b0;
          margin-bottom: 8px;
          font-size: 0.95rem;
        }

        .car-price {
          font-size: 1.8rem;
          font-weight: 700;
          color: #4ade80;
          margin: 15px 0 20px 0;
        }

        .filters-section {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 30px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .filter-group {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-input, .filter-select {
          padding: 12px 15px;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-size: 1rem;
          transition: all 0.3s ease;
          min-width: 150px;
        }

        .filter-input::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        .filter-input:focus, .filter-select:focus {
          outline: none;
          border-color: #4ade80;
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 10px rgba(74, 222, 128, 0.3);
        }

        .filter-select {
          cursor: pointer;
        }

        .filter-select option {
          color: black;
          background-color: white;
        }

        .car-actions {
          display: flex;
          gap: 12px;
        }

        .btn {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .btn-whatsapp {
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: white;
        }

        .btn-whatsapp:hover {
          background: linear-gradient(135deg, #128C7E 0%, #075E54 100%);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(37, 211, 102, 0.4);
        }

        .btn-call {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-call:hover {
          background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
            margin-bottom: 30px;
          }

          .cars-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .car-actions {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .section-title {
            font-size: 1.5rem;
          }

          .container {
            padding: 0 15px;
          }

          .car-details {
            padding: 20px;
          }
        }
      `}</style>
      
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <section className="car-showcase" id="cars">
        <div className="container">
          <h2 className="section-title">Our Luxury Fleet</h2>
          {!loading && (
            <div className="filters-section">
              <div className="filter-group">
                <input
                  type="text"
                  className="filter-input"
                  placeholder="Search by car type..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                />
                <select
                  className="filter-select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">All Types</option>
                  {carTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <input
                  type="number"
                  className="filter-input"
                  placeholder="Min Price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  className="filter-input"
                  placeholder="Max Price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          )}
          {loading ? (
            <div style={{ textAlign: 'center', color: '#ffffff', fontSize: '1.5rem' }}>
              Loading cars...
            </div>
          ) : (
            <div className="cars-grid">
              {filteredCars.map((car) => (
                <div key={car._id} className="car-card">
                  <img src={`http://localhost:5000${car.image}`} alt={car.type} className="car-image" />
                  <div className="car-details">
                    <h3>{car.type}</h3>
                    <p>Color: {car.color}</p>
                    <p className="car-price">{car.price}</p>
                    <div className="car-actions">
                      <a
                        href={`https://wa.me/+250781156736?text=${encodeURIComponent(`Hi, I am interested in booking the ${car.type} (${car.color}) for ${car.price}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp"
                      >
                        <i className="fab fa-whatsapp"></i> WhatsApp
                      </a>
                      <a href="tel:+250785017491" className="btn btn-call">
                        <i className="fas fa-phone"></i> Call
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CarShowcase;