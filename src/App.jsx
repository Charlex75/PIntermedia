import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SeriesList from './components/SeriesList';
import FavoritesList from './components/FavoritesList';
import SerieDetailModal from './components/SerieDetailModal';
import { getAllShows, searchShows } from './tvmazeService';
import { getFavorites, addFavorite, removeFavorite } from './localStorage';
import './App.css';

function App() {
  // Estados principales
  const [series, setSeries] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSerieId, setSelectedSerieId] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  // Cargar series y favoritos al iniciar
  useEffect(() => {
    loadInitialData();
    loadFavorites();
  }, []);

  /**
   * Carga todas las series de la API
   */
  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllShows();
      setSeries(data);
    } catch (err) {
      setError('Error al cargar las series. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Carga favoritos desde localStorage
   */
  const loadFavorites = () => {
    const savedFavorites = getFavorites();
    setFavorites(savedFavorites);
  };

  /**
   * Maneja la búsqueda de series
   */
  const handleSearch = async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);
      const results = await searchShows(searchTerm);
      setSeries(results);
      setShowFavorites(false); // Ocultar favoritos al buscar
    } catch (err) {
      setError('Error en la búsqueda. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Añade o quita una serie de favoritos
   */
  const handleToggleFavorite = (serie) => {
    const isFav = favorites.some(fav => fav.id === serie.id);
    
    if (isFav) {
      const newFavorites = removeFavorite(serie.id);
      setFavorites(newFavorites);
    } else {
      const newFavorites = addFavorite(serie);
      setFavorites(newFavorites);
    }
  };

  /**
   * Abre el modal con los detalles de una serie
   */
  const handleShowDetail = (serie) => {
    setSelectedSerieId(serie.id);
  };

  /**
   * Cierra el modal de detalles
   */
  const handleCloseModal = () => {
    setSelectedSerieId(null);
  };

  /**
   * Muestra todas las series de nuevo
   */
  const handleShowAllSeries = () => {
    setShowFavorites(false);
    loadInitialData();
  };

  /**
   * Muestra solo los favoritos
   */
  const handleShowOnlyFavorites = () => {
    setShowFavorites(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 TVMaze Series</h1>
        <div className="header-actions">
          <button 
            className={!showFavorites ? 'active' : ''}
            onClick={handleShowAllSeries}
          >
            Todas las series
          </button>
          <button 
            className={showFavorites ? 'active' : ''}
            onClick={handleShowOnlyFavorites}
          >
            Favoritos ({favorites.length})
          </button>
        </div>
      </header>

      <main className="app-main">
        {!showFavorites && (
          <SearchBar onSearch={handleSearch} />
        )}

        {loading && (
          <div className="loading">
            <p>Cargando series...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={loadInitialData}>Reintentar</button>
          </div>
        )}

        {!loading && !error && (
          <>
            {showFavorites ? (
              <FavoritesList
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onShowDetail={handleShowDetail}
              />
            ) : (
              <SeriesList
                series={series}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onShowDetail={handleShowDetail}
              />
            )}
          </>
        )}
      </main>

      {selectedSerieId && (
        <SerieDetailModal
          serieId={selectedSerieId}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;