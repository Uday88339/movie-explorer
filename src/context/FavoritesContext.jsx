import { createContext, useContext, useState, useEffect } from "react"

const FavoritesContext = createContext()

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (movie) => {
    const exists = favorites.some((m) => m.imdbID === movie.imdbID)
    if (exists) return
    setFavorites([...favorites, movie])
  }

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((m) => m.imdbID !== id))
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => useContext(FavoritesContext)