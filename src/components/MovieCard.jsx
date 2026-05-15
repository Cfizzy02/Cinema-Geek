import "../css/MovieCard.css"
import { useMovieContext } from "../context/MovieContext"

function MovieCard({movie}) {
  const {addToFavorites, removeFromFavorites, isFavorite, addToWatchlist, removeFromWatchlist, isWatchlisted} = useMovieContext()
  const favorite = isFavorite(movie.id)
  const watchlist = isWatchlisted(movie.id)

  function onWatchlistMovie(e) { 
    e.preventDefault()
    if (watchlist) {
      removeFromWatchlist(movie.id)
    } else {
      addToWatchlist(movie)
    }
  }

  function onFavoriteMovie(e) {
    e.preventDefault()
    if (favorite) {
      removeFromFavorites(movie.id)
    } else {
      addToFavorites(movie)
    }
  }

  const GENRE_MAP = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western"
  }

  const formatDate = (dateString) => {
    
    const [year, month, day] = dateString.split("-")
    const date = new Date(year, month - 1, day)
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  return <div className="movie-card">
    <div className="movie-poster">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>  
      <div className="movie-overlay">
        <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteMovie}>
          ❤︎
        </button>
        <button className={`watch-btn ${watchlist ? "active" : ""}`} onClick={onWatchlistMovie}>
          ╋
        </button>
      </div>
    </div>
    <div className="movie-info">
      <h3>{movie.title}</h3>
      <p>{formatDate(movie.release_date)}</p>
      <p>{movie.genre_ids.map(id => GENRE_MAP[id]).join(", ")}</p>
    </div>
  </div>
}

export default MovieCard