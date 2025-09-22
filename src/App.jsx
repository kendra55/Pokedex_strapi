
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './pages/Home';
import PokemonDetail from './pages/PokemonDetails';
import AppNavbar from './components/searchBar';
import PokemonCard from './components/pokemoncard';
import TeamsPage from './pages/Teams';
import 'bootstrap/dist/css/bootstrap.min.css';




function App() {
 
  

  return (
    <>
 {/* //sytéme de rooting */}
      <BrowserRouter>
      <AppNavbar/>
      <Routes>
        {/* definition des routes */}
        {/* Pour la route / j'affiche mon titreHomepage */}
        <Route path='/' element={<Home/>} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/pokemon" element={<PokemonDetail />} />
        

      

      

        </Routes>
      </BrowserRouter>

     </>
  )
}

export default App
