import "../css/Watchlist.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../components/MovieCard"

function Watchlist() {
   const {watchlist} = useMovieContext()
  
  if (watchlist && watchlist.length > 0) {
    return(
      <div className="watchlist">
        <h2> Your Watchlist </h2>
        <div className="movies-grid">
          {watchlist.map((movie) => (
            <MovieCard movie={movie} key={movie.id}/>
          ))}
        </div>
      </div>
    )
  } 

  return ( <div className="watchlist-empty">
    <h2>Nothing is here!</h2>
    <p> You haven't added any movies to your watchlist yet. </p> 
    <p> Try adding movies to your watchlist by clicking the plus sign!</p>
  </div> )
  
}

export default Watchlist