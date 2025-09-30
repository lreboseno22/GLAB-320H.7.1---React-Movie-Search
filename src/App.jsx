import './App.css';
import { useState, useEffect } from 'react';

import MovieDisplay from './components/MovieDisplay';
import Form from './components/Form';

function App() {

  const apiKey = "f73c0a48";

  const [movie, setMovie] = useState(null);

  const getMovie = async(searchTerm) => {
    try {
      const response = await fetch(`http://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`)
      const data = await response.json();
      setMovie(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getMovie("Clueless");
  }, []);

  return (
    <div className='App'>
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  )
}

export default App
