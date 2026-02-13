// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ cartItems }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const categories = [
    { id: 1, name: "Electronics", path: "/shop?category=electronics" },
    { id: 2, name: "Clothing", path: "/shop?category=clothing" },
    { id: 3, name: "Home & Kitchen", path: "/shop?category=home" },
    { id: 4, name: "Books", path: "/shop?category=books" }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  // Function to check if a link is active
  const isActiveLink = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  // Function to check if a category is active
  const isCategoryActive = (categoryPath) => {
    return location.search.includes(categoryPath.split('=')[1]);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="bg-primary rounded-circle p-2 me-2 d-flex align-items-center justify-content-center" style={{width: '30px', height: '30px'}}>
            <span className="text-white">S</span>
          </span>
          ShopEasy
        </Link>
        
        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Main Navigation */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActiveLink('/', true) ? 'active' : ''}`} 
                to="/"
              >
                Home
                {isActiveLink('/', true) && <span className="visually-hidden">(current)</span>}
              </Link>
            </li>
            
            {/* Shop Dropdown */}
            <li className="nav-item dropdown">
              <a 
                className={`nav-link dropdown-toggle ${isActiveLink('/shop') ? 'active' : ''}`} 
                href="#!" 
                id="shopDropdown" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
              >
                Shop
                {isActiveLink('/shop') && <span className="visually-hidden">(current)</span>}
              </a>
              <ul className="dropdown-menu" aria-labelledby="shopDropdown">
                <li>
                  <Link 
                    className={`dropdown-item ${isActiveLink('/shop') && !location.search ? 'active' : ''}`} 
                    to="/shop"
                  >
                    All Products
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                {categories.map(category => (
                  <li key={category.id}>
                    <Link 
                      className={`dropdown-item ${isCategoryActive(category.path) ? 'active' : ''}`} 
                      to={category.path}
                    >
                      {category.name}
                      {isCategoryActive(category.path) && <span className="visually-hidden">(current)</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActiveLink('/about') ? 'active' : ''}`} 
                to="/about"
              >
                About
                {isActiveLink('/about') && <span className="visually-hidden">(current)</span>}
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActiveLink('/contact') ? 'active' : ''}`} 
                to="/contact"
              >
                Contact
                {isActiveLink('/contact') && <span className="visually-hidden">(current)</span>}
              </Link>
            </li>
          </ul>
          
          {/* Search Form */}
          <form className="d-flex me-3 my-2 my-lg-0" onSubmit={handleSearch}>
            <div className="input-group">
              <input 
                type="search" 
                className="form-control" 
                placeholder="Search products..." 
                aria-label="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-outline-light" type="submit">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </form>
          
          {/* Right-side Icons */}
          <div className="d-flex align-items-center">
            {/* User Account Dropdown */}
            <div className="dropdown me-3">
              <a 
                href="#!" 
                className={`text-light dropdown-toggle ${isActiveLink('/account') ? 'active' : ''}`}
                id="userDropdown" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
              >
                <i className="bi bi-person fs-5"></i>
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                <li>
                  <Link 
                    className={`dropdown-item ${isActiveLink('/account') ? 'active' : ''}`} 
                    to="/account"
                  >
                    My Account
                  </Link>
                </li>
                <li>
                  <Link 
                    className={`dropdown-item ${isActiveLink('/orders') ? 'active' : ''}`} 
                    to="/orders"
                  >
                    Orders
                  </Link>
                </li>
                <li>
                  <Link 
                    className={`dropdown-item ${isActiveLink('/wishlist') ? 'active' : ''}`} 
                    to="/wishlist"
                  >
                    Wishlist
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item">Sign Out</button></li>
              </ul>
            </div>
            
            {/* Cart Icon with Badge */}
            <Link 
              to="/cart" 
              className={`btn position-relative ${isActiveLink('/cart') ? 'btn-primary' : 'btn-outline-light'}`}
            >
              <i className="bi bi-cart3"></i>
              {cartItemsCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartItemsCount}
                  <span className="visually-hidden">cart items</span>
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;