import movies from "../data/movies"

function MovieList({movies}){
    return(
        <ul className="space-y-20">
            {movies.map((movie) => (
                <div key={`${movie.title}-${movie.year}`} className="flex gap-8 p-5 bg-white rounded-xl shadow hover:shadow-lg hover:ring-2 hover:ring-indigo-300 transition">
                  <img src={movie.image} alt={movie.title}
                  className="w-25 h-25 rounded-xl object-cover flex-shrink-0 border-4shadow-sm "/>
                  <div className="flex-1 mt-1 space-y-1 text-black font-semibold text-lg">
                    <h3>Title: {movie.title}</h3>
                    <p>Year: {movie.year}</p>
                    <p>Runtime: {movie.runtime}</p>
                    <div className="flex flex-wrap mt-3 items-center">
                      <span className="mb-2">Genres:</span>
                      <div className="flex flex-wrap gap-3">
                        {movie.genres?.map((g) => (
                          <span
                            key={g}
                            className="inline-flex items-center px-3 py-1 rounded-full bg-[#E6A18F] text-black font-semibold shadow-sm text-xs"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p>IMDB Ratings: {movie.imdbRating}</p>
                    <p>IMDB Votes: {movie.imdbVotes}</p>
                  </div>
                </div>
            ))}
        </ul>

    )
}

export default MovieList;