import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import OrderConfirmation from "./OrderConfirmation";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed)
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;

  // Empty cart check
  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <div className="text-center py-5">
          <i className="bi bi-cart-x text-warning" style={{ fontSize: '4rem' }}></i>
          <h2 className="text-white mt-4 mb-3">No Items to Checkout</h2>
          <p className="text-secondary mb-4">Add some products to your cart first.</p>
          <Link to="/">
            <Button variant="warning">
              <i className="bi bi-shop me-2"></i>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Back Button */}
      <div className="d-flex align-items-center mb-4">
        <Link
          to={"/cart"}
          className="d-flex align-items-center text-secondary text-decoration-none"
        >
          <i className="bi bi-arrow-left me-2 fs-4"></i>
          <span className="fw-semibold fs-5">Back to Cart</span>
        </Link>
      </div>

      {/* Page Title */}
      <h2 className="display-4 fw-bold text-white mb-5 d-flex align-items-center">
        <i className="bi bi-truck text-warning me-3"></i>
        Finalize Order
      </h2>

      <Row>
        {/* Shipping Information Column */}
        <Col lg={8} className="mb-4 mb-lg-0">
          <Card className="bg-dark text-white border-secondary">
            <Card.Body className="p-4">
              <Card.Title className="fs-2 fw-bold text-warning mb-4 pb-3 border-bottom border-secondary d-flex align-items-center">
                <i className="bi bi-geo-alt-fill me-3 fs-1"></i>
                <span>Shipping Information</span>
              </Card.Title>

              <Form onSubmit={handleSubmit}>
                <Row>
                  {Object.keys(deliveryDetails).map((key) => (
                    <Col xs={12} key={key} className="mb-3">
                      <Form.Group controlId={key}>
                        <Form.Label className="text-secondary fw-semibold text-capitalize mb-1 d-flex align-items-center">
                          <i className={`bi bi-${
                            key === 'name' ? 'person' :
                            key === 'address' ? 'house' :
                            key === 'city' ? 'building' : 'mailbox'
                          } me-2 text-warning`}></i>
                          {key === "zip" ? "Pin Code" : key}
                        </Form.Label>
                        <Form.Control
                          type={key === "zip" ? "number" : "text"}
                          name={key}
                          value={deliveryDetails[key]}
                          onChange={handleChange}
                          required
                          placeholder={`Enter your ${key === "zip" ? "pincode" : key}`}
                          className="bg-dark text-white border-secondary py-3"
                          style={{ backgroundColor: '#1f2937' }}
                        />
                      </Form.Group>
                    </Col>
                  ))}
                </Row>

                {/* Confirm Order Button */}
                <div className="mt-4 pt-2">
                  <Button
                    type="submit"
                    variant="warning"
                    className="w-100 py-3 fw-bold fs-5 rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-2 border-0 text-white"
                  >
                    <i className="bi bi-shield-lock-check fs-4"></i>
                    <span>Pay and Confirm Order (₹{cartTotal.toFixed(2)})</span>
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Order Summary Column */}
        <Col lg={4}>
          <Card className="bg-dark text-white border-secondary sticky-lg-top" style={{ top: '5rem' }}>
            <Card.Body className="p-4">
              <Card.Title className="fs-2 fw-bold text-white mb-4 pb-3 border-bottom border-secondary d-flex align-items-center">
                <i className="bi bi-receipt text-warning me-3 fs-1"></i>
                <span>Order Summary</span>
              </Card.Title>

              {/* Cart Items */}
              <div className="mb-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary"
                  >
                    <div>
                      <span className="text-secondary d-block">{item.name}</span>
                      <small className="text-warning">Qty: {item.quantity}</small>
                    </div>
                    <span className="fw-medium text-white">
                      <i className="bi bi-currency-rupee me-1"></i>
                      {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subtotal */}
              <div className="d-flex justify-content-between align-items-center mb-3 fs-5">
                <span className="text-secondary">
                  <i className="bi bi-calculator me-2"></i>
                  SubTotal:
                </span>
                <span className="fw-semibold text-white">
                  <i className="bi bi-currency-rupee me-1"></i>
                  {cartTotal.toFixed(2)}
                </span>
              </div>

              {/* Shipping */}
              <div className="d-flex justify-content-between align-items-center mb-4 fs-5">
                <span className="text-secondary">
                  <i className="bi bi-truck me-2"></i>
                  Shipping:
                </span>
                <span className="fw-semibold text-success">
                  <i className="bi bi-gift me-1"></i>
                  Free
                </span>
              </div>

              {/* Total Due */}
              <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary">
                <span className="fs-2 fw-bold text-white">
                  <i className="bi bi-flag me-2"></i>
                  Total:
                </span>
                <span className="fs-2 fw-bold text-warning">
                  <i className="bi bi-currency-rupee me-1"></i>
                  {cartTotal.toFixed(2)}
                </span>
              </div>

              {/* Security Message */}
              <div className="mt-4 text-secondary small d-flex align-items-center">
                <i className="bi bi-shield-check me-2 text-success"></i>
                Secure payment guaranteed
              </div>

              {/* Payment Methods */}
              <div className="d-flex justify-content-between mt-4 pt-3 border-top border-secondary">
                <i className="bi bi-credit-card fs-4 text-secondary"></i>
                <i className="bi bi-paypal fs-4 text-secondary"></i>
                <i className="bi bi-bank fs-4 text-secondary"></i>
                <i className="bi bi-currency-rupee fs-4 text-secondary"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;