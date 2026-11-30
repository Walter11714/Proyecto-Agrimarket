import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Sección Principal (Hero) */}
      <section className="hero-section">
        <h1>Del Campo a tu Mesa, <br/> Sin Intermediarios</h1>
        <p>
          AgriMarket conecta directamente a los pequeños productores agrícolas de la región 
          con consumidores que buscan alimentos frescos y de calidad.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-primary">Ver Catálogo</Link>
          <Link to="/login" className="btn btn-secondary">Soy Productor</Link>
        </div>
      </section>

      {/* Sección de Características */}
      <section className="features-section">
        <div className="feature-card">
          <h3>🌱 Productos Frescos</h3>
          <p>Alimentos cosechados el mismo día y llevados directo a tus manos.</p>
        </div>
        <div className="feature-card">
          <h3>🤝 Comercio Justo</h3>
          <p>Apoyas directamente a las familias campesinas y productores locales.</p>
        </div>
        <div className="feature-card">
          <h3>🚚 Envío Local</h3>
          <p>Conectamos con productores cercanos a tu ubicación para reducir tiempos.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;