// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5>ShopEasy</h5>
            <p>Your one-stop shop for all your needs. Quality products at affordable prices.</p>
          </div>
          
          <div className="col-md-2 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none text-light">Home</a></li>
              <li><a href="/shop" className="text-decoration-none text-light">Shop</a></li>
              <li><a href="/about" className="text-decoration-none text-light">About Us</a></li>
              <li><a href="/contact" className="text-decoration-none text-light">Contact</a></li>
            </ul>
          </div>
          
          <div className="col-md-2 mb-3">
            <h5>Categories</h5>
            <ul className="list-unstyled">
              <li><a href="/shop?category=electronics" className="text-decoration-none text-light">Electronics</a></li>
              <li><a href="/shop?category=clothing" className="text-decoration-none text-light">Clothing</a></li>
              <li><a href="/shop?category=home" className="text-decoration-none text-light">Home & Kitchen</a></li>
              <li><a href="/shop?category=books" className="text-decoration-none text-light">Books</a></li>
            </ul>
          </div>
          
          <div className="col-md-4 mb-3">
            <h5>Subscribe</h5>
            <p>Subscribe to our newsletter for the latest updates and offers.</p>
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Your email" />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} ShopEasy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;