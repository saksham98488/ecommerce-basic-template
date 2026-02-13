// src/pages/ProductDetails.js
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger text-center">
          Product not found. <Link to="/shop">Continue shopping</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} ${product.name}(s) added to cart!`);
  };

  return (
    <div className="container my-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/shop">Shop</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
        </ol>
      </nav>
      
      <div className="row">
        <div className="col-md-6">
          <img 
            src={product.image} 
            alt={product.name} 
            className="img-fluid rounded"
            style={{ width: '100%', height: '400px', objectFit: 'cover' }}
          />
        </div>
        
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p className="text-muted">Category: {product.category}</p>
          <h3 className="text-primary">${product.price.toFixed(2)}</h3>
          
          <p className="mt-4">{product.description}</p>
          
          <div className="mt-4">
            <label htmlFor="quantity" className="form-label">Quantity:</label>
            <div className="d-flex align-items-center">
              <div className="me-3">
                <input 
                  type="number" 
                  className="form-control" 
                  id="quantity" 
                  min="1" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{ width: '80px' }}
                />
              </div>
              <button 
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          </div>
          
          <div className="mt-4">
            <div className="d-grid gap-2 d-md-flex">
              <button className="btn btn-outline-secondary me-md-2">
                <i className="bi bi-heart"></i> Add to Wishlist
              </button>
              <button className="btn btn-outline-secondary">
                <i className="bi bi-share"></i> Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;