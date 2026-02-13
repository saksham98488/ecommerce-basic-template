// src/pages/Shop.js
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [priceRange, setPriceRange] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Apply filters
  useEffect(() => {
    let result = products;
    
    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter(product => 
        product.category.toLowerCase() === categoryFilter.toLowerCase()
      );
    }
    
    // Price range filter
    if (priceRange === 'under25') {
      result = result.filter(product => product.price < 25);
    } else if (priceRange === '25to50') {
      result = result.filter(product => product.price >= 25 && product.price < 50);
    } else if (priceRange === '50to100') {
      result = result.filter(product => product.price >= 50 && product.price < 100);
    } else if (priceRange === 'over100') {
      result = result.filter(product => product.price >= 100);
    }
    
    setFilteredProducts(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [categoryFilter, priceRange]);

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-3">
          <div className="card mb-4">
            <div className="card-header">
              <h5>Filters</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <h6>Category</h6>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="category" 
                    id="categoryAll" 
                    value="all"
                    checked={categoryFilter === 'all'}
                    onChange={() => setSearchParams({})}
                  />
                  <label className="form-check-label" htmlFor="categoryAll">
                    All Categories
                  </label>
                </div>
                {categories.map(category => (
                  <div className="form-check" key={category.id}>
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="category" 
                      id={`category${category.id}`}
                      value={category.name.toLowerCase()}
                      checked={categoryFilter === category.name.toLowerCase()}
                      onChange={() => setSearchParams({ category: category.name.toLowerCase() })}
                    />
                    <label className="form-check-label" htmlFor={`category${category.id}`}>
                      {category.name}
                    </label>
                  </div>
                ))}
              </div>
              
              <div className="mb-3">
                <h6>Price Range</h6>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="priceRange" 
                    id="priceAll" 
                    value="all"
                    checked={priceRange === 'all'}
                    onChange={() => setPriceRange('all')}
                  />
                  <label className="form-check-label" htmlFor="priceAll">
                    All Prices
                  </label>
                </div>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="priceRange" 
                    id="priceUnder25" 
                    value="under25"
                    checked={priceRange === 'under25'}
                    onChange={() => setPriceRange('under25')}
                  />
                  <label className="form-check-label" htmlFor="priceUnder25">
                    Under $25
                  </label>
                </div>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="priceRange" 
                    id="price25to50" 
                    value="25to50"
                    checked={priceRange === '25to50'}
                    onChange={() => setPriceRange('25to50')}
                  />
                  <label className="form-check-label" htmlFor="price25to50">
                    $25 to $50
                  </label>
                </div>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="priceRange" 
                    id="price50to100" 
                    value="50to100"
                    checked={priceRange === '50to100'}
                    onChange={() => setPriceRange('50to100')}
                  />
                  <label className="form-check-label" htmlFor="price50to100">
                    $50 to $100
                  </label>
                </div>
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="priceRange" 
                    id="priceOver100" 
                    value="over100"
                    checked={priceRange === 'over100'}
                    onChange={() => setPriceRange('over100')}
                  />
                  <label className="form-check-label" htmlFor="priceOver100">
                    Over $100
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Products</h2>
            <span>{filteredProducts.length} products found</span>
          </div>
          
          {currentProducts.length > 0 ? (
            <>
              <div className="row">
                {currentProducts.map(product => (
                  <div key={product.id} className="col-lg-4 col-md-6 mb-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <nav aria-label="Product pagination">
                  <ul className="pagination justify-content-center">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => paginate(currentPage - 1)}
                      >
                        Previous
                      </button>
                    </li>
                    
                    {[...Array(totalPages)].map((_, index) => (
                      <li 
                        key={index} 
                        className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                      >
                        <button 
                          className="page-link" 
                          onClick={() => paginate(index + 1)}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => paginate(currentPage + 1)}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          ) : (
            <div className="alert alert-info text-center">
              No products found matching your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;