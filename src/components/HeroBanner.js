// src/components/HeroBanner.js
import React from 'react';
import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <div className="bg-primary text-white py-5 mb-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1 className="display-4 fw-bold">Summer Sale</h1>
            <p className="lead">Up to 50% off on selected items. Limited time offer!</p>
            <Link to="/shop" className="btn btn-light btn-lg px-4">
              Shop Now
            </Link>
          </div>
          <div className="col-lg-6 d-none d-lg-block">
            <img 
              src="https://via.placeholder.com/600x300?text=Summer+Sale" 
              alt="Summer Sale" 
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;