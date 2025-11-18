import SerieCard from './SerieCard';
import './FavoritesList.css';

const FavoritesList = ({ favorites, onToggleFavorite, onShowDetail }) => {
  
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <p>No tienes series favoritas aún</p>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      <h2>Mis Favoritos</h2>
      <div className="favorites-list">
        {favorites.map((serie) => (
          <SerieCard
            key={serie.id}
            serie={serie}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
            onShowDetail={onShowDetail}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;