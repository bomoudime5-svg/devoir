import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Catalogue from "./pages/Catalogue";
import Contact from "./pages/Contact";
import AjoutArticle from "./pages/AjoutArticle";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex gap-6">
              <h1 className="text-xl font-bold text-emerald-400">MonApp</h1>
              <Link
                to="/"
                className="hover:text-emerald-400 absolute top-4 right-50"
              >
                Accueil
              </Link>
              <Link
                to="/catalogue"
                className="hover:text-emerald-400 absolute top-4 right-26"
              >
                Catalogue
              </Link>
              <Link
                to="/contact"
                className="hover:text-emerald-400 absolute top-4 right-6"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/ajout-article" element={<AjoutArticle />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
