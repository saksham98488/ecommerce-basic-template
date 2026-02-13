// src/pages/About.js
import React from 'react';

const About = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">About Us</li>
            </ol>
          </nav>

          {/* Page Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">About ShopEasy</h1>
            <p className="lead">Your trusted shopping destination since 2010</p>
          </div>

          {/* Our Story Section */}
          <section className="mb-5">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-4">Our Story</h2>
                <p className="text-muted">
                  Founded in 2010, ShopEasy started as a small family business with a vision to make online shopping 
                  accessible, convenient, and enjoyable for everyone. What began as a modest operation has grown into 
                  a trusted e-commerce platform serving millions of customers worldwide.
                </p>
                <p className="text-muted">
                  Our journey has been guided by a simple principle: put customers first. This philosophy has helped 
                  us weather industry changes and emerge as a leader in the e-commerce space.
                </p>
              </div>
              <div className="col-md-6">
                <img 
                  src="https://via.placeholder.com/500x300?text=Our+Story" 
                  alt="Our Story" 
                  className="img-fluid rounded shadow"
                />
              </div>
            </div>
          </section>

          {/* Mission & Vision Section */}
          <section className="mb-5 py-4 bg-light rounded">
            <div className="row">
              <div className="col-md-6 mb-4 mb-md-0">
                <div className="text-center p-3">
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '70px', height: '70px'}}>
                    <i className="bi bi-eye-fill text-white fs-3"></i>
                  </div>
                  <h3 className="fw-bold">Our Vision</h3>
                  <p className="text-muted">
                    To create a world where everyone can access quality products at affordable prices, 
                    delivered with exceptional service that exceeds expectations.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="text-center p-3">
                  <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '70px', height: '70px'}}>
                    <i className="bi bi-bullseye text-white fs-3"></i>
                  </div>
                  <h3 className="fw-bold">Our Mission</h3>
                  <p className="text-muted">
                    To provide an unparalleled shopping experience through curated products, 
                    competitive pricing, fast delivery, and customer service that sets the industry standard.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="mb-5">
            <h2 className="text-center fw-bold mb-4">Our Values</h2>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="bg-info rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <i className="bi bi-people-fill text-white fs-4"></i>
                    </div>
                    <h5 className="card-title">Customer First</h5>
                    <p className="card-text text-muted">
                      Our customers are at the heart of everything we do. Their satisfaction is our ultimate goal.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="bg-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <i className="bi bi-shield-check text-white fs-4"></i>
                    </div>
                    <h5 className="card-title">Integrity</h5>
                    <p className="card-text text-muted">
                      We conduct business with honesty, transparency, and respect for all stakeholders.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="bg-danger rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <i className="bi bi-lightbulb-fill text-white fs-4"></i>
                    </div>
                    <h5 className="card-title">Innovation</h5>
                    <p className="card-text text-muted">
                      We continuously seek new ways to improve our services and enhance the shopping experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-5">
            <h2 className="text-center fw-bold mb-4">Meet Our Team</h2>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card text-center border-0 shadow-sm">
                  <img 
                    src="https://via.placeholder.com/300x300?text=CEO" 
                    className="card-img-top rounded-circle w-50 mx-auto mt-4" 
                    alt="CEO" 
                  />
                  <div className="card-body">
                    <h5 className="card-title">Sarah Johnson</h5>
                    <p className="text-muted">CEO & Founder</p>
                    <p className="card-text">
                      With over 15 years of experience in e-commerce, Sarah leads our company with vision and passion.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card text-center border-0 shadow-sm">
                  <img 
                    src="https://via.placeholder.com/300x300?text=CTO" 
                    className="card-img-top rounded-circle w-50 mx-auto mt-4" 
                    alt="CTO" 
                  />
                  <div className="card-body">
                    <h5 className="card-title">Michael Chen</h5>
                    <p className="text-muted">Chief Technology Officer</p>
                    <p className="card-text">
                      Michael ensures our platform remains cutting-edge, secure, and user-friendly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card text-center border-0 shadow-sm">
                  <img 
                    src="https://via.placeholder.com/300x300?text=COO" 
                    className="card-img-top rounded-circle w-50 mx-auto mt-4" 
                    alt="COO" 
                  />
                  <div className="card-body">
                    <h5 className="card-title">Emma Rodriguez</h5>
                    <p className="text-muted">Chief Operations Officer</p>
                    <p className="card-text">
                      Emma oversees our logistics and ensures your orders arrive quickly and safely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-primary text-white py-5 rounded mb-5">
            <div className="row text-center">
              <div className="col-md-3 col-6 mb-4 mb-md-0">
                <h2 className="fw-bold">500K+</h2>
                <p>Happy Customers</p>
              </div>
              <div className="col-md-3 col-6 mb-4 mb-md-0">
                <h2 className="fw-bold">10K+</h2>
                <p>Products Available</p>
              </div>
              <div className="col-md-3 col-6">
                <h2 className="fw-bold">100+</h2>
                <p>Employees</p>
              </div>
              <div className="col-md-3 col-6">
                <h2 className="fw-bold">12</h2>
                <p>Years of Excellence</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;