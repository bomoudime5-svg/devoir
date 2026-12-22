import { Link } from "react-router-dom";

export default function Navbar({ nbFavoris }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">CinéGestion</Link>
        
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/films">Liste des films</Link>
          <Link className="nav-link" to="/ajouter">Ajouter un film</Link>
          <Link className="nav-link" to="/favoris">
            Favoris <span className="badge bg-warning text-dark">{nbFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}