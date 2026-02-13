// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 product-card">
      <img 
        src={product.image} 
        className="card-img-top" 
        alt={product.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text flex-grow-1">{product.description.substring(0, 60)}...</p>
        <div className="mt-auto">
          <p className="card-text fw-bold text-primary">${product.price.toFixed(2)}</p>
          <div className="d-flex justify-content-between">
            <Link to={`/product/${product.id}`} className="btn btn-outline-primary">
              View Details
            </Link>
            <button className="btn btn-primary">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;