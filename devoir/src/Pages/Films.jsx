import { useState } from "react";
import FilmCard from "../Components/FilmCard";

function Films({ films, favoris, onToggleFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{filmsFiltres.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        {recherche && (
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => setRecherche("")}
          >
            Effacer
          </button>
        )}
      </div>
      {filmsFiltres.length === 0 ? (
        <p className="alert alert-info">Aucun film trouvé.</p>
      ) : (
        <div className="row">
          {filmsFiltres.map((film) => (
            <FilmCard  key={film.id}
              film={film}
              estFavori={favoris.some((fav) => fav.id === film.id)}
              onToggleFavori={onToggleFavori}
              onSupprimer={onSupprimer}></FilmCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default Films;