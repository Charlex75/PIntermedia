import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SeriesList from './components/SeriesList';
import FavoritesList from './components/FavoritesList';
import SerieDetailModal from './components/SerieDetailModal';
import Filters from './components/Filters';
import { getAllShows, searchShows } from './tvmazeService';
import { getFavorites, addFavorite, removeFavorite } from './localStorage';
import './App.css';

function App() {
  const [allSeries, setAllSeries] = useState([]); // Series originales
  const [filteredSeries, setFilteredSeries] = useState([]); // Series filtradas
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSerieId, setSelectedSerieId] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    loadInitialData();
    loadFavorites();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllShows();
      setAllSeries(data);
      setFilteredSeries(data);
    } catch (err) {
      setError('Error al cargar las series. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = () => {
    const savedFavorites = getFavorites();
    setFavorites(savedFavorites);
  };

  const handleSearch = async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);
      const results = await searchShows(searchTerm);
      setAllSeries(results);
      setFilteredSeries(results);
      setShowFavorites(false);
    } catch (err) {
      setError('Error en la búsqueda. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filtered) => {
    setFilteredSeries(filtered);
  };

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

  const handleShowDetail = (serie) => {
    setSelectedSerieId(serie.id);
  };

  const handleCloseModal = () => {
    setSelectedSerieId(null);
  };

  const handleShowAllSeries = () => {
    setShowFavorites(false);
    loadInitialData();
  };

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
          <>
            <SearchBar onSearch={handleSearch} />
            <Filters 
              series={allSeries} 
              onFilterChange={handleFilterChange} 
            />
          </>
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
                series={filteredSeries}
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