import SerieCard from './SerieCard';
import './SeriesList.css';

const SeriesList = ({ series, favorites, onToggleFavorite, onShowDetail }) => {
  
  const isFavorite = (serieId) => {
    return favorites.some(fav => fav.id === serieId);
  };

  if (series.length === 0) {
    return <p className="no-results">No se encontraron series</p>;
  }

  return (
    <div className="series-list">
      {series.map((serie) => (
        <SerieCard
          key={serie.id}
          serie={serie}
          isFavorite={isFavorite(serie.id)}
          onToggleFavorite={onToggleFavorite}
          onShowDetail={onShowDetail}
        />
      ))}
    </div>
  );
};

export default SeriesList;