import { Link } from "react-router-dom";

export default function Accueil() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Bienvenue sur GL-APP
      </h1>
      <p className="text-slate-600 mb-6 max-w-2xl">
        Utilisez la barre de navigation ci-dessus pour explorer les différentes
        sections sans recharger la page.
      </p>
      <p>Vous pouvez cliquer ici pour la liste de nos produits.</p>
      <div className="p-3 max-w-max text-center text-xl font-bold bg-blue-200 border border-blue-500 rounded-md mt-1">
        <Link to="/catalogue">Liste des articles</Link>
      </div>
    </div>
  );
}
