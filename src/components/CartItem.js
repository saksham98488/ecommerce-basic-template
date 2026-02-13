// src/components/CartItem.js
import React from 'react';

const CartItem = ({ item, updateQuantity, removeItem }) => {
  return (
    <div className="card mb-3">
      <div className="row g-0">
        <div className="col-md-3">
          <img 
            src={item.image} 
            className="img-fluid rounded-start" 
            alt={item.name}
            style={{ height: '150px', objectFit: 'cover', width: '100%' }}
          />
        </div>
        <div className="col-md-9">
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <h5 className="card-title">{item.name}</h5>
              <button 
                className="btn-close" 
                onClick={() => removeItem(item.id)}
                aria-label="Remove item"
              ></button>
            </div>
            <p className="card-text">${item.price.toFixed(2)}</p>
            
            <div className="d-flex align-items-center">
              <span className="me-2">Quantity:</span>
              <div className="btn-group" role="group">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="btn btn-outline-secondary disabled">{item.quantity}</span>
                <button 
                  type="button" 
                  className="btn btn-outline-secondary"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <div className="ms-auto">
                <strong>Total: ${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;