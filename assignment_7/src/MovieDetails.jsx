import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import movies from './MovieData';
import './MoiveDetails.css';


const MovieDetails = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));
  const navigate = useNavigate();

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div className="details-container">
      <img src={movie.poster} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <button onClick={() => navigate(`/book/${movie.id}`)}>Book Seat</button>
    </div>
  );
};

export default MovieDetails;
