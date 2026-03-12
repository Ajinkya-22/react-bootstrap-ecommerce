import React from "react";
import { initialProducts } from "../data/product";
import { Button, OverlayTrigger, Tooltip } from "react-bootstrap";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((p) => p.category)),
];

const categoryIcons = {
  "All": "bi-grid",
  "Laptop": "bi-laptop",
  "Phone": "bi-phone",
  "Tablet": "bi-tablet",
  "Camera": "bi-camera"
};

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="d-flex gap-2 mb-4">
      {availableCategories.map((category) => (
        <OverlayTrigger
          key={category}
          placement="bottom"
          overlay={<Tooltip>{category}</Tooltip>}
        >
          <Button
            variant={selectedCategory === category ? "warning" : "outline-secondary"}
            onClick={() => setSelectedCategory(category)}
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '40px', height: '40px' }}
          >
            <i className={`bi ${categoryIcons[category] || 'bi-tag'}`}></i>
          </Button>
        </OverlayTrigger>
      ))}
    </div>
  );
};

export default CategoryFilter;