import React from "react";
import { useCart } from "../context/CartContext";
import { Image, Button } from "react-bootstrap";

const CartItem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  return (
    <div className="bg-dark p-3 rounded-3 border border-secondary mb-3">
      <div className="d-flex gap-3">
        {/* Image */}
        <Image
          src={item.image}
          alt={item.name}
          rounded
          style={{ width: '70px', height: '70px', objectFit: 'cover' }}
          className="border border-secondary"
        />

        {/* Details */}
        <div className="flex-grow-1">
          <h6 className="text-white mb-1">{item.name}</h6>
          <p className="text-warning mb-2">
            <i className="bi bi-currency-rupee me-1"></i>
            {item.price.toFixed(2)}
          </p>

          {/* Quantity Controls */}
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <Button
                onClick={() => removeFromCart(item.id)}
                variant="outline-secondary"
                size="sm"
                className="p-0 d-flex align-items-center justify-content-center"
                style={{ width: '28px', height: '28px' }}
              >
                <i className="bi bi-dash"></i>
              </Button>
              
              <span className="text-white mx-2">{item.quantity}</span>
              
              <Button
                onClick={() => addToCart(item)}
                variant="outline-warning"
                size="sm"
                className="p-0 d-flex align-items-center justify-content-center"
                style={{ width: '28px', height: '28px' }}
              >
                <i className="bi bi-plus"></i>
              </Button>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="text-warning fw-bold">
                <i className="bi bi-currency-rupee me-1"></i>
                {(item.price * item.quantity).toFixed(2)}
              </span>
              
              <Button
                onClick={() => removeFromCart(item.id, true)}
                variant="link"
                className="text-danger p-0"
              >
                <i className="bi bi-trash3"></i>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;