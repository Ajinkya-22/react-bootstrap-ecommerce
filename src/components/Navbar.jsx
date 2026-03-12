import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Container, Navbar as BSNavbar, Badge } from "react-bootstrap";

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <BSNavbar 
      bg="dark" 
      variant="dark" 
      sticky="top" 
      className="py-3"
      style={{ 
        backgroundColor: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #f97316'
      }}
    >
      <Container>
        {/* Logo */}
        <Link to="/" className="text-decoration-none">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-house-door-fill text-warning fs-1"></i>
            <h1 className="fs-1 fw-bold text-uppercase text-white mb-0">
              WDM<span className="text-warning">STORE</span>
            </h1>
          </div>
        </Link>

        {/* Cart Icon */}
        <Link to="/cart" className="position-relative text-decoration-none">
          <div 
            className="p-2 rounded-3 border"
            style={{ 
              backgroundColor: 'rgba(249, 115, 22, 0.1)',
              borderColor: 'rgba(249, 115, 22, 0.5)'
            }}
          >
            <i className="bi bi-cart-fill text-warning fs-4"></i>
            {cartCount > 0 && (
              <Badge 
                bg="danger" 
                pill 
                className="position-absolute top-0 start-100 translate-middle"
              >
                {cartCount}
              </Badge>
            )}
          </div>
        </Link>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;