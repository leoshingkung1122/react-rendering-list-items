export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img className="poster" src={movie.image} alt={movie.title} loading="lazy" />

      <div className="movie-info">
  <p className="title-line"><span className="label">Title:</span>
  <span className="value">{movie.title}</span></p>
  <p><span className="label">Year:</span>
  <span className="value">{movie.year}</span></p>
  <p><span className="label">Runtime:</span>
  <span className="value">{movie.runtime}</span></p>

  <div className="genres">
    <span className="label">Genres:</span>
    {movie.genres?.map(g => <span key={g} className="genre-chip">{g}</span>)}
  </div>

  <p><span className="label">IMDB Ratings:</span><span className="value">{movie.imdbRating}</span></p>
  <p><span className="label">IMDB Votes:</span><span className="value">{movie.imdbVotes}</span></p>
</div>
    </div>
  );
}