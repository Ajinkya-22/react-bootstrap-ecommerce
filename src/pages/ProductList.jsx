import React, { useState } from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { Container, Row, Col } from "react-bootstrap";

const ProductList = () => {
  const { products } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <Container className="py-4">
      {/* Search Filter */}
      <Row className="mb-4">
        <Col xs={12}>
          <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </Col>
      </Row>

      {/* Category Filter */}
      <Row className="mb-4">
        <Col xs={12}>
          <CategoryFilter
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </Col>
      </Row>

      {/* Section Title */}
      <Row className="mb-4">
        <Col>
          <h2 className="fs-2 fw-bold text-white d-flex align-items-center">
            <i className="bi bi-grid-3x3-gap-fill text-warning me-3"></i>
            Featured Gear
            <span className="text-warning ms-2">({products.length} Items)</span>
          </h2>
        </Col>
      </Row>

      {/* Product Grid */}
      <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
        {filterProducts.map((product) => (
          <Col key={product.id}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>

      {/* Empty State */}
      {filterProducts.length === 0 && (
        <Row className="mt-5">
          <Col className="text-center py-5">
            <i className="bi bi-emoji-frown text-warning" style={{ fontSize: '4rem' }}></i>
            <h4 className="text-white mt-3 mb-2">No Products Found</h4>
            <p className="text-secondary mb-4">
              No products match your search criteria.
            </p>
            <button 
              className="btn btn-warning"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
            >
              <i className="bi bi-arrow-repeat me-2"></i>
              Clear Filters
            </button>
          </Col>
        </Row>
      )}

      {/* Results Count */}
      {filterProducts.length > 0 && (
        <Row className="mt-4">
          <Col>
            <p className="text-secondary small">
              <i className="bi bi-info-circle me-2 text-warning"></i>
              Showing {filterProducts.length} of {products.length} products
            </p>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default ProductList;