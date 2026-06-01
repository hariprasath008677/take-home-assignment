import React, { useState, useEffect } from "react";

function MovieDetails(props) {
  const id = props.match.params.id;

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const response = await fetch(`/api/movies/${id}`);
      const data = await response.json();
      setMovie(data);
    }

    getMovie();
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => window.location.href = "/"}>
        Back To Movies
      </button>

      <h1>{movie.title}</h1>

      <p><strong>Original Title:</strong> {movie.original_title}</p>
      <p><strong>Tagline:</strong> {movie.tagline || "No tagline"}</p>
      <p><strong>Status:</strong> {movie.status}</p>
      <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
      <p><strong>Rating:</strong> {movie.vote_average}/10</p>
      <p><strong>Vote Count:</strong> {movie.vote_count}</p>
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Overview:</strong></p>
      <p>{movie.overview}</p>
    </div>
  );
}

export default MovieDetails;