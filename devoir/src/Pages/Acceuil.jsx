import { Link } from "react-router-dom";

export default function Accueil({ totalFilms, totalFavoris }) {
  return (
    <div className="text-center py-5">
      <h1 className="display-5 fw-bold">Bienvenue sur CINÉ+</h1>
      <p className="lead">Votre petite application de gestion de films.</p>
      <p>Nombre de films dans la collection : <strong>5 (a modifier)</strong></p>
      <Link to="/films" className="btn btn-primary">Voir les films</Link>
        <div className="lead">
        <span className="badge bg-primary fs-6 me-2">{totalFilms} films disponibles</span>
        <span className="badge bg-warning text-dark fs-6">{totalFavoris} favoris</span>
      </div>
       <Link to="/films" className="btn btn-dark btn-lg me-2">Voir les films</Link>
       <Link to="/ajouter" className="btn btn-outline-dark btn-lg">Ajouter un film</Link>
    </div>

  );
}
