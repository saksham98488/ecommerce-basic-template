// src/components/CategorySection.js
import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const CategorySection = () => {
  return (
    <section className="my-5">
      <div className="container">
        <h2 className="text-center mb-4">Shop by Category</h2>
        <div className="row">
          {categories.map(category => (
            <div key={category.id} className="col-md-3 col-6 mb-4">
              <Link 
                to={`/shop?category=${category.name.toLowerCase()}`} 
                className="text-decoration-none"
              >
                <div className="card text-center h-100 category-card">
                  <div className="card-body">
                    <h5 className="card-title">{category.name}</h5>
                    <p className="card-text">Explore our {category.name} collection</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;