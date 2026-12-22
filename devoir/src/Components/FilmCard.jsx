export default function FilmCard({ Film, estFavori, onToggleFavori, onSupprimer }){
 
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={film.image} 
          className="card-img-top" 
          alt={film.titre} 
          style={{ height: "320px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{film.titre}</h5>
          <p className="card-text mb-1"><strong>Réalisateur :</strong> {film.realisateur}</p>
          <p className="card-text mb-1"><strong>Année :</strong> {film.annee}</p>
          <p className="card-text mb-1"><strong>Genre :</strong> {film.genre}</p>
          <p className="card-text mb-3"><strong>Note :</strong> ⭐ {film.note}/10</p>

          <div className="mt-auto d-flex justify-content-between gap-2">
            <button
              className={`btn btn-sm ${estFavori ? "btn-warning" : "btn-outline-warning"}`}
              onClick={() => onToggleFavori(film)}
            >
              {estFavori ? "★ Retirer favori" : "☆ Favori"}
            </button>

            <button
              className="btn btn-sm btn-danger"
              onClick={() => onSupprimer(film.id)}
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


