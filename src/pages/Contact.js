// src/pages/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle form submission here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
            </ol>
          </nav>

          {/* Page Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">Get In Touch</h1>
            <p className="lead">We'd love to hear from you. Here's how you can reach us.</p>
          </div>

          <div className="row">
            {/* Contact Information */}
            <div className="col-lg-5 mb-5 mb-lg-0">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-4">Contact Information</h3>
                  
                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-geo-alt-fill text-white"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Address</h5>
                      <p className="text-muted mb-0">
                        123 Commerce Street<br />
                        Suite 456<br />
                        San Francisco, CA 94107
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-telephone-fill text-white"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Phone</h5>
                      <p className="text-muted mb-0">
                        Main: (123) 456-7890<br />
                        Toll-Free: (800) SHOP-EASY
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-info rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-envelope-fill text-white"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Email</h5>
                      <p className="text-muted mb-0">
                        support@shopeasy.com<br />
                        sales@shopeasy.com
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-start">
                    <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-clock-fill text-white"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Business Hours</h5>
                      <p className="text-muted mb-0">
                        Monday-Friday: 9am - 8pm EST<br />
                        Saturday: 10am - 6pm EST<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>

                  <hr className="my-4" />

                  <h5 className="fw-bold mb-3">Follow Us</h5>
                  <div className="d-flex">
                    <a href="#!" className="text-decoration-none me-3">
                      <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" 
                           style={{width: '40px', height: '40px'}}>
                        <i className="bi bi-facebook text-white"></i>
                      </div>
                    </a>
                    <a href="#!" className="text-decoration-none me-3">
                      <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" 
                           style={{width: '40px', height: '40px'}}>
                        <i className="bi bi-twitter text-white"></i>
                      </div>
                    </a>
                    <a href="#!" className="text-decoration-none me-3">
                      <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" 
                           style={{width: '40px', height: '40px'}}>
                        <i className="bi bi-instagram text-white"></i>
                      </div>
                    </a>
                    <a href="#!" className="text-decoration-none">
                      <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" 
                           style={{width: '40px', height: '40px'}}>
                        <i className="bi bi-linkedin text-white"></i>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-4">Send Us a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="name" className="form-label">Your Name</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          id="name" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label htmlFor="email" className="form-label">Your Email</label>
                        <input 
                          type="email" 
                          className="form-control" 
                          id="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="subject" 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label">Your Message</label>
                      <textarea 
                        className="form-control" 
                        id="message" 
                        rows="5"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="my-5">
            <h2 className="text-center fw-bold mb-4">Frequently Asked Questions</h2>
            <div className="accordion" id="faqAccordion">
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingOne">
                  <button 
                    className="accordion-button" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#collapseOne" 
                    aria-expanded="true" 
                    aria-controls="collapseOne"
                  >
                    How long does shipping take?
                  </button>
                </h3>
                <div 
                  id="collapseOne" 
                  className="accordion-collapse collapse show" 
                  aria-labelledby="headingOne" 
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    Standard shipping typically takes 3-5 business days within the continental US. 
                    Express shipping options are available at checkout for faster delivery.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingTwo">
                  <button 
                    className="accordion-button collapsed" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#collapseTwo" 
                    aria-expanded="false" 
                    aria-controls="collapseTwo"
                  >
                    What is your return policy?
                  </button>
                </h3>
                <div 
                  id="collapseTwo" 
                  className="accordion-collapse collapse" 
                  aria-labelledby="headingTwo" 
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    We offer a 30-day return policy for most items in original condition. 
                    Some items may have specific return conditions, which will be noted on the product page.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingThree">
                  <button 
                    className="accordion-button collapsed" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#collapseThree" 
                    aria-expanded="false" 
                    aria-controls="collapseThree"
                  >
                    Do you ship internationally?
                  </button>
                </h3>
                <div 
                  id="collapseThree" 
                  className="accordion-collapse collapse" 
                  aria-labelledby="headingThree" 
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    Yes, we ship to over 50 countries worldwide. International shipping rates and delivery times 
                    vary by destination and will be calculated at checkout.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Map Section */}
          <section className="my-5">
            <h2 className="text-center fw-bold mb-4">Our Location</h2>
            <div className="card border-0 shadow-sm">
              <div className="card-body p-0">
                <div className="bg-light d-flex align-items-center justify-content-center" style={{height: '300px'}}>
                  <div className="text-center">
                    <i className="bi bi-map fs-1 text-muted"></i>
                    <p className="mt-2 text-muted">Interactive map would be displayed here</p>
                    <button className="btn btn-outline-primary mt-2">View Larger Map</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;