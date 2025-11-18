import { useState, useEffect } from 'react';
import './SerieDetailModal.css';

const SerieDetailModal = ({ serieId, onClose }) => {
  const [serieDetail, setSerieDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSerieDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.tvmaze.com/shows/${serieId}`);
        if (!response.ok) throw new Error('Error al cargar los detalles');
        const data = await response.json();
        setSerieDetail(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (serieId) {
      fetchSerieDetail();
    }
  }, [serieId]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!serieId) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {loading && <p>Cargando detalles...</p>}
        
        {error && <p className="error">Error: {error}</p>}

        {serieDetail && (
          <div className="modal-body">
            <div className="modal-header">
              {serieDetail.image && (
                <img 
                  src={serieDetail.image.original} 
                  alt={serieDetail.name}
                  className="modal-image"
                />
              )}
              <div className="modal-info">
                <h2>{serieDetail.name}</h2>
                
                <div className="modal-meta">
                  {serieDetail.premiered && (
                    <span>📅 {serieDetail.premiered}</span>
                  )}
                  {serieDetail.rating?.average && (
                    <span>⭐ {serieDetail.rating.average}</span>
                  )}
                  {serieDetail.status && (
                    <span>📺 {serieDetail.status}</span>
                  )}
                </div>

                {serieDetail.genres && serieDetail.genres.length > 0 && (
                  <div className="modal-genres">
                    {serieDetail.genres.map((genre, index) => (
                      <span key={index} className="genre-tag">
                        {genre}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {serieDetail.summary && (
              <div className="modal-description">
                <h3>Sinopsis</h3>
                <div 
                  dangerouslySetInnerHTML={{ __html: serieDetail.summary }}
                />
              </div>
            )}

            {serieDetail.network && (
              <div className="modal-network">
                <strong>Red:</strong> {serieDetail.network.name} ({serieDetail.network.country?.name})
              </div>
            )}

            {serieDetail.schedule && (
              <div className="modal-schedule">
                <strong>Horario:</strong> {serieDetail.schedule.days.join(', ')} a las {serieDetail.schedule.time}
              </div>
            )}

            {serieDetail.officialSite && (
              <a 
                href={serieDetail.officialSite} 
                target="_blank" 
                rel="noopener noreferrer"
                className="official-site-link"
              >
                Sitio Oficial ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SerieDetailModal;