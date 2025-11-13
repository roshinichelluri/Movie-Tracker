import { useState, useEffect } from 'react';
import MovieCard from './MovieCard.jsx';
import { v4 as uuidv4 } from "uuid";
import './App.css';

function App() {
  const [moviesList, setMoviesList] = useState(() => {
    const saved = localStorage.getItem("moviesList");
    return saved ? JSON.parse(saved) : [];
  });

  const [newMovie, setNewMovie] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("moviesList", JSON.stringify(moviesList));
  }, [moviesList]);

  function addMovie() {
    if (newMovie.trim() === "") return;
    if (moviesList.some(m => m.name.toLowerCase() === newMovie.toLowerCase())) {
      alert('Movie is already in the list');
      return;
    }
    setMoviesList([
      ...moviesList,
      { name: newMovie.trim(), id: uuidv4(), watched: false, liked: false, review: "" }
    ]);
    setNewMovie("");
  }

  function deleteMovie(id) {
    setMoviesList(moviesList.filter((movie) => movie.id !== id));
  }

  function toggleWatched(id) {
    setMoviesList(
      moviesList.map((movie) => {
        if (movie.id === id) {
          if (!movie.watched) {
            const review = prompt(`How did you like "${movie.name}"? Write a quick review:`);
            return { ...movie, watched: true, review: review || "" };
          } else {
            return { ...movie, watched: false, review: "" };
          }
        }
        return movie;
      })
    );
  }

  function toggleLiked(id) {
    setMoviesList(
      moviesList.map((movie) =>
        movie.id === id ? { ...movie, liked: !movie.liked } : movie
      )
    );
  }

  function clearAllMovies() {
    setMoviesList([]);
  }

  const movieExists = moviesList.some(
    (movie) => movie.name.toLowerCase() === newMovie.toLowerCase()
  );

  const filteredMovies = moviesList
    .filter((movie) => {
      if (filter === "watched") return movie.watched;
      if (filter === "unwatched") return !movie.watched;
      if (filter === "liked") return movie.liked;
      return true;
    })
    .filter((movie) => {
      return movie.name.toLowerCase().includes(newMovie.toLowerCase());
    });

  return (
    <div className="App">
    {/* Top controls: Search + Filter */}
    <div className="top-controls">
      <input
        placeholder="Search or Add Movie"
        value={newMovie}
        onChange={(e) => setNewMovie(e.target.value)}
      />
      {newMovie && !movieExists && (
        <i className="fa-solid fa-plus" onClick={addMovie}></i>
      )}
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="watched">Already Watched</option>
        <option value="unwatched">Yet to Watch</option>
        <option value="liked">Liked</option>
      </select>
    </div>

    <hr />

    {moviesList.length > 0 ? (
      <>
        {filter === "all" && <h1>You have {moviesList.length} movies in your list</h1>}
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onDelete={deleteMovie}
            onToggle={toggleWatched}
            onLikeToggle={toggleLiked}
          />
        ))}
        {filter === "all" && (
          <div className="clear-btn">
            <button onClick={clearAllMovies}>Clear All</button>
          </div>
        )}
      </>
    ) : (
      <h3>No Movies Yet! Start adding some</h3>
    )}
  </div>
  );
}

export default App;
