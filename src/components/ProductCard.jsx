import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Card, Button } from "react-bootstrap";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <Card className="bg-dark text-white border-secondary h-100">
      <Link to={`/product/${product.id}`}>
        <Card.Img 
          variant="top" 
          src={product.image} 
          style={{ height: '200px', objectFit: 'cover' }}
        />
      </Link>
      
      <Card.Body>
        {/* Price Badge */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="text-warning mb-0">
            <i className="bi bi-currency-rupee me-1"></i>
            {product.price.toFixed(2)}
          </h5>
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="text-decoration-none">
          <h6 className="text-white fw-bold mb-2">{product.name}</h6>
        </Link>

        {/* Description */}
        <p className="text-secondary small mb-3">
          {product.description.substring(0, 60)}...
        </p>

        {/* Category */}
        <p className="text-secondary small mb-3">
          <i className="bi bi-tag me-1"></i>
          {product.category}
        </p>

        {/* Add to Cart Button */}
        <Button 
          variant="warning" 
          size="sm"
          className="w-100 d-flex align-items-center justify-content-center gap-2"
          onClick={() => addToCart(product)}
        >
          <i className="bi bi-cart-plus"></i>
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;