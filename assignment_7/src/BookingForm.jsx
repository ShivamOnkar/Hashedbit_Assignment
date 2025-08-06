import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import movies from './MovieData';
import './BookingForm.css';

const BookingForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const navigate = useNavigate();
  const { id } = useParams();

  const movie = movies.find(movie => movie.id === parseInt(id));

  const handleSubmit = e => {
    e.preventDefault();
    navigate(`/confirmation/${id}`, {
      state: { ...formData, bookingId: Math.floor(Math.random() * 1000000) }
    });
  };

  return (
    <div className="booking-container">
      {movie && (
        <div className="booking-movie">
          <img src={movie.poster} alt={movie.title} />
          <h3>{movie.title}</h3>
          <p>{movie.description}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          required
          onChange={e => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          required
          onChange={e => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Mobile"
          required
          onChange={e => setFormData({ ...formData, mobile: e.target.value })}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default BookingForm;
