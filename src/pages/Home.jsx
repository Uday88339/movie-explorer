import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"

const starWords = ["avenger", "batman", "star wars", "harry potter", "Jumanji", "monster", "marvel", "spider", "godzilla"];

const Home = () => {
  const [movies, setMovies] = useState([])
  const [query, setquery] = useState("")
  const [error, setError] = useState(null)
  const { favorites, addFavorite, removeFavorite } = useFavorites()


  const fetchMovie = async(term) => {
    try{
    const res = await fetch(`https://omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_KEY}&s=${encodeURIComponent(term)}`)
    const data = await res.json()
    

    if(data.Response === "False"){
      setMovies([])
      setError(`No results for "${term}". Try another title.`)
      return
    }

    setMovies(data.Search)
    }catch(err){
      setMovies([])
      setError("Network problem. Check your internet and try again.")

    }
  }

  useEffect(() => {
    const word = starWords[Math.floor(Math.random()*starWords.length)]
    fetchMovie(word)
  }, [])
  

  const searchMovie = (e) => {
    e.preventDefault()
    if(!query.trim()) return
    fetchMovie(query)
  }
  return (
    <main className="container py-3">
      <form className="d-flex p-2 mt-3 align-items-center" onSubmit={searchMovie}>
        <input type="text" className="form-control me-2" aria-label="Search" placeholder="Search Movies" value={query} onChange={(e) => setquery(e.target.value)} />
        <button className="btn-outline theme-success" type="submit">Search</button>
      </form>
      {error && <p className="text-danger mt-3">{error}</p>}
      <div className="row g-3 mt-2">
 
  {movies.map((movie) => {
    const isFavorite = favorites.some((m) => m.imdbID === movie.imdbID)
    return (
    <div className="col-md-3 col-2" key={movie.imdbID}>
      <div className="card h-100">
        {movie.Poster !== "N/A" && (
          <img src={movie.Poster} className="card-img-top" alt={movie.Title} />
        )}
        <div className="card-body">
          <h6>{movie.Title}</h6>
          <p className="text-muted">{movie.Year}</p>
          <Link to={`/movie/${movie.imdbID}`} className="btn-outline theme-primary ms-2">
            Details
          </Link>
          {isFavorite ? (
            <button className="btn-outline theme-danger ms-2" onClick={()=> removeFavorite(movie.imdbID)}>Remove</button>
          ):(
            <button className="btn-outline theme-success ms-2" onClick={()=> addFavorite(movie)}>♡ Add</button>
          )}
        </div>
      </div>
    </div>
    )
})}
</div>
    </main>
  )

}
export default Home
