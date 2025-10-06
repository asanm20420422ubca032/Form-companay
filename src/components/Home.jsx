import React, { useState, useEffect } from 'react';
import './Home.css';  

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock data for featured products
  useEffect(() => {
    const fetchFeaturedProducts = () => {
      setTimeout(() => {
        setFeaturedProducts([
          {
            id: 1,
            name: 'Organic Vegetables',
            description: 'Fresh, pesticide-free vegetables',
            image: '🥦'
          },
          {
            id: 2,
            name: 'Farm Fresh Fruits',
            description: 'Seasonal fruits from our orchards',
            image: '🍎'
          },
          {
            id: 3,
            name: 'Dairy Products',
            description: 'Pure milk and dairy items',
            image: '🥛'
          }
        ]);
        setIsLoading(false);
      }, 1000);
    };

    fetchFeaturedProducts();
  }, []);

  // Auto slide for hero section
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to GreenFarm</h1>
          <p>Growing healthy, sustainable food for your family</p>
          <button className="cta-button">Explore Our Farm</button>
        </div>
        <div className="hero-slider">
          <div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
            <span className="slide-emoji">🌾</span>
            <p>Organic Farming</p>
          </div>
          <div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
            <span className="slide-emoji">🚜</span>
            <p>Modern Equipment</p>
          </div>
          <div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
            <span className="slide-emoji">🌱</span>
            <p>Sustainable Practices</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Our Featured Products</h2>
        {isLoading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Stats Section */}
      <StatsSection />
    </div>
  );
};

// Stats Component with useState
const StatsSection = () => {
  const [stats, setStats] = useState([
    { id: 1, value: 0, target: 500, label: 'Acres of Land', suffix: '+' },
    { id: 2, value: 0, target: 50, label: 'Products', suffix: '+' },
    { id: 3, value: 0, target: 1000, label: 'Happy Customers', suffix: '+' },
    { id: 4, value: 0, target: 25, label: 'Years Experience', suffix: '+' }
  ]);

  useEffect(() => {
    const intervals = stats.map(stat => {
      return setInterval(() => {
        setStats(prevStats => 
          prevStats.map(s => 
            s.id === stat.id && s.value < stat.target 
              ? { ...s, value: s.value + Math.ceil(stat.target / 50) }
              : s
          )
        );
      }, 50);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="stats">
      <div className="stats-grid">
        {stats.map(stat => (
          <div key={stat.id} className="stat-item">
            <h3>{stat.value > stat.target ? stat.target : stat.value}{stat.suffix}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;