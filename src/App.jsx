import movies from "./data/movies";           
import MovieCard from "./components/MovieCard";


export default function App() {
  return (
    <main className="container">
      <h1 className="page-title">Movie List Section</h1>

      <section className="movie-list-section">
        {movies.map((m) => (
          <MovieCard key={`${m.title}-${m.year}`} movie={m} />
        ))}
      </section>
    </main>
  );
}