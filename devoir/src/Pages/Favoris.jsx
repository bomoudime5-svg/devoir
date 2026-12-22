function Favoris({ favoris, onToggleFavori, onSupprimer }) {
  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      {favoris.length === 0 ? (
        <p className="alert alert-warning">Vous n'avez aucun film en favori pour le moment.</p>
      ) : (
        <div className="row">
          {favoris.map((film) => (
           <FilmCard>
              key={film.id}
              film={film}
              estFavori={true}
              onToggleFavori={onToggleFavori}
              onSupprimer={onSupprimer}
            
           </FilmCard>
          ))}
        </div>
      )}
    </div>
  );
} 
export default Favoris;