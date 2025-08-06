import React from 'react';
import movies from './MovieData';
import { useNavigate } from 'react-router-dom';
import './MovieList.css';

const MovieList = () => {
  const navigate = useNavigate();

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <div
          key={movie.id}
          className="movie-card"
          onClick={() => navigate(`/details/${movie.id}`)}
        >
          <img src={movie.poster} alt={movie.title} />
          <h4>{movie.title}</h4>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
