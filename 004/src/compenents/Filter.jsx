function Filtre({ filter, setFilter, remaining }) {
  const boutons = [
    { valeur: "all", label: "Toutes" },
    { valeur: "active", label: "Actives" },
    { valeur: "completed", label: "Terminées" },
  ];

  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <div className="d-flex gap-2">
        {boutons.map((b) => (
          <button
            key={b.valeur}
            className={`btn btn-sm rounded-pill px-3 ${
              filter === b.valeur ? "btn-primary" : "btn-light border"
            }`}
            onClick={() => setFilter(b.valeur)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <span className="text-muted small">
        {remaining} tâche{remaining > 1 ? "s" : ""} restante{remaining > 1 ? "s" : ""}
      </span>
    </div>
  );
}

export default Filtre;