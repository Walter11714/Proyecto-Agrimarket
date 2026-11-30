import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Error cargando productos", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando productos del campo...</p>;

  return (
    <div>
      <div className="catalog-header">
        <h2 className="page-title">Nuestro Catálogo</h2>
        <p>Encuentra los mejores productos directamente de nuestros agricultores.</p>
        
        {/* Barra de búsqueda visual */}
        <div className="search-bar">
          <input type="text" placeholder="Buscar tomate, plátano, lechuga..." />
          <button className="btn">Buscar</button>
        </div>
      </div>

      <div className="products-grid">
        {products.length > 0 ? (
          products.map(p => <ProductCard key={p.id} product={p} />)
        ) : (
          <p>No hay productos disponibles en este momento.</p>
        )}
      </div>
    </div>
  );
};

export default Products;