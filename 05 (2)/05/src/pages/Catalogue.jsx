import { Link } from "react-router-dom";

export default function Catalogue() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Notre Catalogue
      </h1>
      <div className="bg-emerald-400 text-white px-4 py-2 rounded-md hover:bg-emerald-500 transition-colors duration-300 absolute top-24 right-12 flex items-center gap-2 justify-center text-lg font-semibold shadow-md">
        <Link to="/ajout-article">+ Nouvel article</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-emerald-400 mb-2">
            INFORMATIQUE
          </h2>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Ordinateur portable 14 pro
          </h1>
          <p className="text-slate-600 mb-4 semibold text-lg">450 000 FCFA</p>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-emerald-500 transition-colors duration-300 flex items-center gap-2 justify-center text-lg semibold shadow-md text-center w-full">
            Voir les détails
          </button>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-emerald-400 mb-2">
            PERIPHERIQUES
          </h2>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Ecran IPS 27 pouces
          </h1>
          <p className="text-slate-600 mb-4 semibold text-lg">135 000 FCFA</p>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-emerald-500 transition-colors duration-300 flex items-center gap-2 justify-center text-lg semibold shadow-md text-center w-full">
            Voir les détails
          </button>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-emerald-400 mb-2">
            ACCESSOIRES
          </h2>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Clavier mécanique sans fil
          </h1>
          <p className="text-slate-600 mb-4 semibold text-lg">45 000 FCFA</p>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-emerald-500 transition-colors duration-300 flex items-center gap-2 justify-center text-lg semibold shadow-md text-center w-full">
            Voir les détails
          </button>
        </div>
      </div>
    </div>
  );
}
