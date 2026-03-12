import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <Container className="py-5">
      <Card 
        className="bg-dark text-white text-center mx-auto border-success"
        style={{ 
          maxWidth: '600px',
          borderRadius: '24px',
          borderColor: '#15803d'
        }}
      >
        <Card.Body className="p-5">
          {/* Success Icon */}
          <div className="mb-4">
            <i 
              className="bi bi-check-circle-fill" 
              style={{ 
                fontSize: '5rem',
                color: '#22c55e'
              }}
            ></i>
          </div>
          
          {/* Title */}
          <Card.Title className="display-5 fw-bold mb-3 d-flex align-items-center justify-content-center">
            <i className="bi bi-check2-circle text-warning me-3"></i>
            Order Confirmed!
          </Card.Title>
          
          {/* Message */}
          <Card.Text className="text-secondary mb-4 fs-5">
            <i className="bi bi-envelope-check me-2 text-warning"></i>
            Your transaction is complete. A confirmation email has been sent to your account.
          </Card.Text>

          {/* Delivery Details Card */}
          <div 
            className="p-4 mb-4 text-start rounded-3 font-monospace"
            style={{ 
              backgroundColor: 'rgba(22, 163, 74, 0.2)',
              border: '1px solid #15803d',
              color: '#86efac'
            }}
          >
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-truck text-warning me-2 fs-5"></i>
              <span className="fw-bold">Delivery Address</span>
            </div>
            
            <p className="fw-semibold fs-5 mb-2 d-flex align-items-center">
              <i className="bi bi-person me-2 text-warning"></i>
              {deliveryDetails?.name}
            </p>
            <p className="mb-2 d-flex align-items-center">
              <i className="bi bi-house me-2 text-warning"></i>
              {deliveryDetails?.address}
            </p>
            <p className="mb-0 d-flex align-items-center">
              <i className="bi bi-geo-alt me-2 text-warning"></i>
              {deliveryDetails?.city}, {deliveryDetails?.zip}
            </p>
          </div>

          {/* Continue Shopping Button */}
          <Link to={"/"} className="text-decoration-none">
            <Button 
              variant="warning"
              className="px-5 py-3 fw-bold rounded-pill shadow-lg d-inline-flex align-items-center justify-content-center gap-3 border-0 text-white"
              style={{ fontSize: '1.1rem' }}
            >
              <i className="bi bi-shop fs-4"></i>
              Continue Shopping
              <i className="bi bi-arrow-right-short fs-4"></i>
            </Button>
          </Link>

          {/* Additional Info */}
          <div className="mt-4 text-secondary small d-flex align-items-center justify-content-center">
            <i className="bi bi-printer me-2"></i>
            Save this confirmation for your records
          </div>

          {/* Order Number (Random for demo) */}
          <div className="mt-3 text-secondary small">
            <i className="bi bi-upc-scan me-2"></i>
            Order #: WDM{Math.floor(Math.random() * 10000)}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default OrderConfirmation;