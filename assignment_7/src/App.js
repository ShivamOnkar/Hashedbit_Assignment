import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieList from './MovieList';
import MovieDetails from './MovieDetails';
import BookingForm from './BookingForm';
import Confirmation from './Confirmation';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<MovieList />} />
      <Route path="/details/:id" element={<MovieDetails />} />
      <Route path="/book/:id" element={<BookingForm />} />
      <Route path="/confirmation/:id" element={<Confirmation />} />
    </Routes>
  </BrowserRouter>
);

export default App;
