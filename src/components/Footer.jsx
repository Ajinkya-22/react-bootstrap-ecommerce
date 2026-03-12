import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-secondary text-center py-4 mt-5 border-top border-secondary">
      <Container>
        <p className="small mb-0">
          <i className="bi bi-c-circle me-2"></i>
          {currentYear} Develop By Ajinkya. All Rights Reserved. |{' '}
          <span className="text-warning fw-semibold">
            <i className="bi bi-stars me-1"></i>
            Advanced E-commerce Simulation
          </span>
        </p>
      </Container>
    </footer>
  );
};

export default Footer;