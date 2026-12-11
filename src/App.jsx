import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import MovieDetails from './pages/MovieDetails'
import Favorites from './pages/Favorites'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/movie/:id' element={<MovieDetails/>}/>
      <Route path='/favorite' element={<Favorites/>}/>
    </Routes>
    

    </>
  )
}

export default App