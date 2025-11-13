import'./MovieCard.css';
function MovieCard({ movie, onDelete, onToggle, onLikeToggle }) {
  return (
    <div className='movie-card'>
      <div className='movie-name'>
        <h4>{movie.name}</h4>
      </div>
      <div className='movie-actions'>
      <i
        className={movie.liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}
        onClick={() => onLikeToggle(movie.id)}
        style={{ cursor: "pointer", marginRight: "10px" }}
      ></i>

      <i
        className={movie.watched ? "fa-solid fa-xmark" : "fa-solid fa-check"}
        onClick={() => onToggle(movie.id)}
        style={{ cursor: "pointer", marginRight: "10px" }}
      ></i>

      <p>{movie.review !== "" && movie.review}</p>
      <button onClick={() => onDelete(movie.id)}>Delete</button>
      </div>
    </div>
  );
}

export default MovieCard;
