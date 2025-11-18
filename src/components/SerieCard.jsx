import './SerieCard.css';

const SerieCard = ({ serie, isFavorite, onToggleFavorite, onShowDetail }) => {
  
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(serie);
  };

  return (
    <div className="serie-card" onClick={() => onShowDetail(serie)}>
      <div className="serie-card-image">
        {serie.image ? (
          <img 
            src={serie.image.medium} 
            alt={serie.name}
          />
        ) : (
          <div className="no-image">Sin imagen</div>
        )}
      </div>
      
      <div className="serie-card-content">
        <h3 className="serie-card-title">{serie.name}</h3>
        
        <button
          className={`favorite-button ${isFavorite ? 'favorite-active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
};

export default SerieCard;