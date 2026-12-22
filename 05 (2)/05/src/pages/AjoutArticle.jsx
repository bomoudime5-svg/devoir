export default function AjoutArticle() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-2xl mx-auto mt-8 ">
      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Ajouter un nouvel article
      </h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nom de l'article
          </label>
          <input
            type="text"
            className="border border-slate-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 w-full px-3 py-2"
            placeholder="EX: Souris"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Catégorie
          </label>
          <select className="border border-slate-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 w-full px-3 py-2">
            <option>INFORMATIQUE</option>
            <option>PERIPHERIQUES</option>
            <option>ACCESSOIRES</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Prix
          </label>
          <input
            type="number"
            className="border border-slate-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 w-full px-3 py-2"
            placeholder="EX: 15000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Description
          </label>
          <textarea
            className="border border-slate-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 w-full px-3 py-2"
            placeholder="Caractéristiques principales..."
            rows={4}
          />
        </div>
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="text-gray-700 bg-none flex items-center gap-2 justify-center text-lg font-semibold"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="bg-emerald-400 text-white px-4 py-2 rounded-md hover:bg-emerald-500 transition-colors duration-300 flex items-center gap-2 justify-center text-lg font-semibold shadow-md"
          >
            Enregistrer l'article
          </button>
        </div>
      </form>
    </div>
  );
}
