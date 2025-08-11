import MovieImage from "../assets/Movie Image.png";
import MovieImage1 from "../assets/Movie Image (1).png";
import MovieImage2 from "../assets/Movie Image (2).png";

function MovieList() {

    const movies = [
        {
            id: 1,
            title: "Assassin's Creed",
            Year: 2006,
            Runtime: "30 Mins",
            Genre: ["Crime","Action"],
            Ratings: 6.7,
            Votes: "N/A",
            Image: MovieImage,
        },

        {
            id: 2,
            title: "Luke Cage",
            Year: 2016,
            Runtime: "55 Mins",
            Genre: ["Crime","Action"],
            Ratings: "N/A",
            Votes: "N/A",
            Image: MovieImage1,
        },

        {
            id: 3,
            title: "Doctor Strange",
            Year: 2016,
            Runtime: "N/A",
            Genre: ["Fantasy","Action"],
            Ratings: "N/A",
            Votes: "N/A",
            Image: MovieImage2,
        }
        
    ]

    return (
        <div className="flex flex-col relative left-[40%] top-15 gap-10 w-fit items-center">
            <h1 className="text-[40px] font-bold">Movie List Section</h1>

            <div className="p-4 w-fit flex flex-col gap-10 items-center">
                {
                    movies.map((movie) => {
                        return <div key={movie.id} className="border-2 border-gray-300 rounded-lg p-4 w-fit flex flex-row gap-5 items-start bg-white text-black font-normal text-[20px] pr-10">
                                    <img src={movie.Image} alt={movie.title} className="w-[90px]" />
                                    <div className="flex flex-col gap-3">
                                        <p>Title:{movie.title}</p>
                                        <p>Year: {movie.Year}</p>
                                        <p>Runtime: {movie.Runtime}</p>
                                        <p>Genres: {movie.Genre.map((genre) => {
                                            return <span key={genre} className="bg-[#EAAC99] rounded-xl p-2 pl-4 pr-4 mr-4">{genre}</span>
                                        })} </p>
                                        <p>IMDB Ratings: {movie.Ratings}</p>
                                        <p>IMDB Votes: {movie.Votes}</p>
                                    </div>
                            </div>
                    })
                }
            </div>
        </div>
    )
}

export default MovieList;