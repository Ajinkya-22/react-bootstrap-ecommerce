import React from "react";
import { Form } from "react-bootstrap";

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="bg-dark p-4 rounded-4 shadow-lg mb-4 border border-secondary">
      <div className="position-relative">
        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-warning"></i>
        
        <Form.Control
          type="text"
          placeholder="Search products by name or feature..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-dark text-white border-secondary ps-5 py-3"
          style={{ backgroundColor: '#1f2937' }}
        />

        {searchTerm && (
          <i 
            className="bi bi-x-circle-fill position-absolute top-50 end-0 translate-middle-y me-3 text-danger"
            style={{ cursor: 'pointer' }}
            onClick={() => setSearchTerm("")}
          ></i>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;