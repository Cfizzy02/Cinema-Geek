import {createContext, useState, useContext, useEffect} from "react" 

const MovieContext = createContext() 

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
  const [favorites, setFavorites] = useState([])
  const [watchlist, setWatchlist] = useState([])

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites")
    const storedWatch = localStorage.getItem("watchlist")
    if (storedFavs) setFavorites(JSON.parse(storedFavs))
    if (storedWatch) setWatchlist(JSON.parse(storedWatch))
  }, [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  const addToFavorites = (movie) => {
    setFavorites(prev => [...prev, movie])
  }

  const removeFromFavorites = (movieID) => {
    setFavorites(prev => prev.filter(movie => movie.id != movieID))
  }

  const isFavorite = (movieID) => {
    return favorites.some(movie => movie.id === movieID)
  }

  const addToWatchlist = (movie) => {
    setWatchlist(prev => [...prev, movie])
  }

  const removeFromWatchlist = (movieID) => {
    setWatchlist(prev => prev.filter(movie => movie.id != movieID))
  }

  const isWatchlisted = (movieID) => {
    return watchlist.some(movie => movie.id === movieID)
  }


  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isWatchlisted
  }

  return ( <MovieContext.Provider value={value}>
    {children}
  </MovieContext.Provider>
  )

}