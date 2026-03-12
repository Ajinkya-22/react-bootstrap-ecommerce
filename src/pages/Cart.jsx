import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart();

  // Empty cart view
  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <div className="text-center py-5">
          <i className="bi bi-cart-x text-warning" style={{ fontSize: '4rem' }}></i>
          <h2 className="text-white mt-4 mb-3">Your Cart is Empty</h2>
          <p className="text-secondary mb-4">Looks like you haven't added anything yet.</p>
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
          to={"/"}
          className="d-flex align-items-center text-secondary text-decoration-none"
        >
          <i className="bi bi-chevron-left me-2 fs-4"></i>
          <span className="fw-semibold fs-5">Back to Store</span>
        </Link>
      </div>

      {/* Cart Title */}
      <h2 className="display-5 fw-bold text-white mb-5 d-flex align-items-center">
        <i className="bi bi-cart-check text-warning me-3"></i>
        Shopping Cart ({cartCount})
      </h2>

      <Row>
        {/* Cart Items Column */}
        <Col lg={8} className="mb-4 mb-lg-0">
          <div className="d-flex flex-column gap-3">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </Col>

        {/* Order Summary Column */}
        <Col lg={4}>
          <Card className="bg-dark text-white border-secondary sticky-lg-top" style={{ top: '5rem' }}>
            <Card.Body className="p-4">
              <Card.Title className="fs-2 fw-bold mb-4 pb-3 border-bottom border-secondary d-flex align-items-center">
                <i className="bi bi-receipt text-warning me-3"></i>
                <span>Order Total</span>
              </Card.Title>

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
                  Shipping (Express):
                </span>
                <span className="fw-semibold text-success">
                  <i className="bi bi-gift me-1"></i>
                  Free
                </span>
              </div>

              {/* Estimated Total */}
              <div className="d-flex justify-content-between align-items-center pt-3 border-top border-secondary mb-4">
                <span className="fs-3 fw-bold text-white">
                  <i className="bi bi-flag me-2"></i>
                  Total:
                </span>
                <span className="fs-3 fw-bold text-warning">
                  <i className="bi bi-currency-rupee me-1"></i>
                  {cartTotal.toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Link to={"/checkout"} className="text-decoration-none">
                <Button 
                  variant="warning" 
                  className="w-100 py-3 fw-bold fs-5 rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-2 border-0 text-white"
                >
                  <i className="bi bi-shield-lock-check fs-4"></i>
                  <span>Proceed Securely</span>
                  <i className="bi bi-arrow-right-short fs-4"></i>
                </Button>
              </Link>

              {/* Security Message */}
              <p className="text-secondary small text-center mt-3 mb-0">
                <i className="bi bi-lock me-1"></i>
                All transactions are encrypted and secure.
              </p>

              {/* Payment Methods */}
              <div className="d-flex justify-content-center gap-3 mt-4 text-secondary">
                <i className="bi bi-credit-card fs-4"></i>
                <i className="bi bi-paypal fs-4"></i>
                <i className="bi bi-bank fs-4"></i>
                <i className="bi bi-currency-rupee fs-4"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;