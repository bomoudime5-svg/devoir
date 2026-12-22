import AjouterFilm from "../Pages/AjouterFilm";
import { useState } from "react";
import FilmCard from "../components/FilmCard";

export default function FilmList({ films, favoris, onToggleFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <h2 className="mb-3">Liste des films</h2>

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>
      {filmsFiltres.length === 0 ? (
        <p className="alert alert-info">Aucun film trouvé.</p>
      ) : (
        <div className="row">
          {filmsFiltres.map((film) => (
            <FilmCard>
                key={film.id}
              film={film}
              estFavori={favoris.some((fav) => fav.id === film.id)}
              onToggleFavori={onToggleFavori}
              onSupprimer={onSupprimer}
            </FilmCard>
          ))}
        </div>
      )}
    </div>
  );
}

