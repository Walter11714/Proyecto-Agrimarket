import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p><strong>Categoría:</strong> {product.category}</p>
      <p><strong>Productor:</strong> {product.producer}</p>
      <div className="product-price">
        ${product.price.toLocaleString('es-CO')}
      </div>
    </div>
  );
};

export default ProductCard;