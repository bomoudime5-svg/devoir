import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import films from "./data/filmsData";

import FilmList from "./Components/FilmList";
import Navbar from "./Components/Navbar";
import Accueil from "./Pages/Acceuil";
import AjouterFilm from "./Pages/AjouterFilm";
import Favoris from "./Pages/Favoris";

export default function App(){
 const [Films, setFilms] = useState(FilmsData);
 const [Favoris, setFavoris] = useState([]);
  const AjouterFilm = (nouveauFilm) => {
    setFilms([...Films, nouveauFilm]);
  };
 const supprimerFilm = (id) => {
    const index = Films.findIndex((Film) => Film.id === id);
    if (index !== -1) {
      const nouvelleListe = [
        ...films.slice(0, index),
        ...films.slice(index + 1)
      ];
      setFilms(nouvelleListe);
    }

    const indexFav = favoris.findIndex((fav) => fav.id === id);
    if (indexFav !== -1) {
      setFavoris([
        ...Favoris.slice(0, indexFav),
        ...Favoris.slice(indexFav + 1)
      ]);
    }
  };
 const toggleFavori = (film) => {
    const index = favoris.findIndex((fav) => fav.id === film.id);
    if (index === -1) {
      setFavoris([...favoris, film]);
    } else {
      setFavoris([
        ...favoris.slice(0, index),
        ...favoris.slice(index + 1)
      ]);
    }
  };
  return(
  <BrowserRouter>
      <Navbar nbFavoris={favoris.length}></Navbar>

      <div className="container pb-5">
        <Routes>
          <Route 
            path="/" 
            element={<Accueil totalFilms={Films.length} totalFavoris={Favoris.length}></Accueil>} 
          />
          <Route 
            path="/Films" 
            element={
              <FilmList  films={Films}
                favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}>
              </FilmList>
            } 
          />
          <Route 
            path="/Ajouter" 
            element={<AjouterFilm  onAjouterFilm={AjouterFilm}></AjouterFilm>} 
          />
          <Route 
            path="/Favoris" 
            element={
             <Favoris  Favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}></Favoris>
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );


}
