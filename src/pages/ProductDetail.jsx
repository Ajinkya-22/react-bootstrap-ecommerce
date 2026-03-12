import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { initialProducts } from "../data/product";
import { useCart } from "../context/CartContext";
import { Container, Row, Col, Image, Button, Card, Badge } from "react-bootstrap";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const { addToCart } = useCart();

  useEffect(() => {
    setProduct(initialProducts.find((data) => data.id == id));
  }, [id]);

  if (!product) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Card className="bg-dark text-white border-secondary shadow-lg">
        <Card.Body className="p-4 p-md-5">
          {/* Back Button */}
          <Link to={"/"} className="text-decoration-none d-inline-block mb-4">
            <div className="d-flex align-items-center text-secondary">
              <i className="bi bi-arrow-left-circle-fill text-warning me-2 fs-3"></i>
              <span className="fw-semibold fs-5">Back to All Products</span>
            </div>
          </Link>

          <Row>
            {/* Product Image Column */}
            <Col lg={6} className="mb-4 mb-lg-0 text-center">
              <div className="position-relative d-inline-block">
                <Image
                  src={product.image}
                  alt={product.name}
                  fluid
                  className="rounded-4 shadow-lg border border-secondary"
                  style={{ 
                    maxWidth: '100%',
                    height: 'auto',
                    maxHeight: '400px',
                    objectFit: 'cover'
                  }}
                />
                <Badge 
                  bg="warning" 
                  className="position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill"
                >
                  <i className="bi bi-star-fill me-1"></i>
                  Featured
                </Badge>
              </div>
            </Col>

            {/* Product Details Column */}
            <Col lg={6}>
              <div className="d-flex flex-column h-100">
                {/* Category Badge */}
                <div className="mb-3">
                  <Badge bg="secondary" className="px-3 py-2">
                    <i className="bi bi-tag me-1"></i>
                    {product.category}
                  </Badge>
                </div>

                {/* Title */}
                <h1 className="display-4 fw-bold text-white mb-3">
                  {product.name}
                </h1>
                
                {/* Price */}
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-warning bg-opacity-10 rounded-3 p-3">
                    <span className="display-5 fw-bold text-warning">
                      <i className="bi bi-currency-rupee me-1"></i>
                      {product.price.toFixed(2)}
                    </span>
                    <span className="text-secondary ms-3 small">+ Free Shipping</span>
                  </div>
                </div>

                {/* Product Overview Section */}
                <h2 className="fs-2 fw-bold mb-3 pb-2 border-bottom d-flex align-items-center"
                    style={{ borderColor: 'rgba(249, 115, 22, 0.3)' }}>
                  <i className="bi bi-info-square-fill text-warning me-3"></i>
                  <span>Product Overview</span>
                </h2>

                {/* Description */}
                <p className="text-secondary fs-5 lh-base mb-4">
                  <i className="bi bi-quote me-2 text-warning"></i>
                  {product.description}
                </p>

                {/* Features List */}
                <Card className="bg-dark border-secondary mb-4">
                  <Card.Header className="border-secondary bg-transparent text-warning">
                    <i className="bi bi-lightning-charge-fill me-2"></i>
                    Key Features
                  </Card.Header>
                  <Card.Body>
                    <ul className="list-unstyled mb-0">
                      <li className="mb-3 d-flex align-items-center">
                        <div className="bg-warning bg-opacity-10 p-2 rounded-3 me-3">
                          <i className="bi bi-gem text-warning"></i>
                        </div>
                        <span className="text-white">High-Quality, Professional Grade Materials</span>
                      </li>
                      <li className="mb-3 d-flex align-items-center">
                        <div className="bg-warning bg-opacity-10 p-2 rounded-3 me-3">
                          <i className="bi bi-shield-check text-warning"></i>
                        </div>
                        <span className="text-white">Comprehensive 1-Year Manufacturer Warranty</span>
                      </li>
                      <li className="d-flex align-items-center">
                        <div className="bg-warning bg-opacity-10 p-2 rounded-3 me-3">
                          <i className="bi bi-truck text-warning"></i>
                        </div>
                        <span className="text-white">Immediate Shipping for In-Stock Items</span>
                      </li>
                    </ul>
                  </Card.Body>
                </Card>

                {/* Action Buttons */}
                <div className="mt-auto d-flex flex-column gap-3">
                  <Button
                    onClick={() => addToCart(product)}
                    variant="warning"
                    className="w-100 py-3 fw-bold rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-3 border-0 text-white"
                    size="lg"
                  >
                    <i className="bi bi-cart-plus fs-4"></i>
                    <span>Add to Cart</span>
                    <i className="bi bi-chevron-right fs-4"></i>
                  </Button>

                  <Link to={"/"} className="w-100 text-decoration-none">
                    <Button
                      variant="outline-warning"
                      className="w-100 py-3 fw-bold rounded-pill d-flex align-items-center justify-content-center gap-2"
                      size="lg"
                    >
                      <i className="bi bi-shop fs-4"></i>
                      <span>Keep Shopping</span>
                    </Button>
                  </Link>
                </div>

                {/* Additional Info */}
                <div className="mt-4 d-flex justify-content-between text-secondary small">
                  <span>
                    <i className="bi bi-check-circle-fill text-success me-1"></i>
                    In Stock
                  </span>
                  <span>
                    <i className="bi bi-arrow-repeat me-1"></i>
                    7 Days Return
                  </span>
                  <span>
                    <i className="bi bi-shield-check me-1"></i>
                    Secure
                  </span>
                </div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ProductDetail;