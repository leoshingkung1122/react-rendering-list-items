import "./App.css";
import MovieList from "./component/movieList";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section max-w-3xl mx-auto space-y-8 w-[450px] h-[350px] ">
        <MovieList movies={movies}/>
      </section>
    </div>
  );
}

export default App;
