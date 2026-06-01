import React, { useState, useEffect } from "react";
import "./App.css";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getMovies() {
      const response = await fetch("/api/movies");
      const payload = await response.json();
      setMovies(payload.data);
    }

    getMovies();
  }, []);

  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => window.location.href = `/movie/${movie.id}`}
            style={{ cursor: "pointer" }}
          >
            <h3>{movie.title}</h3>

            <p>
              <strong>Tagline:</strong>{" "}
              {movie.tagline || "No tagline"}
            </p>

            <p>
              <strong>Rating:</strong>{" "}
              {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;