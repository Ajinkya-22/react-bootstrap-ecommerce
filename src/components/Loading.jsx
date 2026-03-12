import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loading = () => {
  return (
    <div className="d-flex justify-content-center align-items-center p-5">
      <Spinner animation="border" variant="warning" size="sm" className="me-2" />
      <span className="text-secondary">Loading...</span>
    </div>
  );
};

export default Loading;