import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '0.5rem', borderRadius: '8px' }}>
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <p>Categoría: {product.category}</p>
      <p>Productor: {product.producer}</p>
    </div>
  );
};

export default ProductCard;