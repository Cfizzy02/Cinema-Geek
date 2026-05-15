import "../css/Favorites.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites() {
  const {favorites} = useMovieContext()
  
  if (favorites && favorites.length > 0) {
    return(
      <div className="favorites">
        <h2> Your Favorite Movies </h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id}/>
          ))}
        </div>
      </div>
    )
  } 

  return ( <div className="favorites-empty">
    <h2>Nothing is here!</h2>
    <p> You haven't favorited any movies yet. </p> 
    <p> Try adding movies to your favorites by clicking the heart!</p>
  </div> )
  
}

export default Favorites