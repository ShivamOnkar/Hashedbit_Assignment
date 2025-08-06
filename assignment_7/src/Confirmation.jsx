// Confirmation.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';

const Confirmation = () => {
  const { state } = useLocation();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Booking Confirmed!</h2>
      <p>Booking ID: <strong>{state.bookingId}</strong></p>
      <p>Name: {state.name}</p>
      <p>Email: {state.email}</p>
      <p>Mobile: {state.mobile}</p>
    </div>
  );
};

export default Confirmation;
