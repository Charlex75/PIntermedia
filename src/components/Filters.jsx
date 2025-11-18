import { useState, useEffect } from 'react';
import './Filters.css';

const Filters = ({ series, onFilterChange }) => {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [minRating, setMinRating] = useState(0);

  // Extraer géneros únicos de todas las series
  const getAllGenres = () => {
    const genresSet = new Set();
    series.forEach(serie => {
      if (serie.genres && serie.genres.length > 0) {
        serie.genres.forEach(genre => genresSet.add(genre));
      }
    });
    return Array.from(genresSet).sort();
  };

  const genres = getAllGenres();

  // Aplicar filtros y ordenación
  useEffect(() => {
    let filtered = [...series];

    // Filtrar por género
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(serie => 
        serie.genres && serie.genres.includes(selectedGenre)
      );
    }

    // Filtrar por rating mínimo
    filtered = filtered.filter(serie => {
      const rating = serie.rating?.average || 0;
      return rating >= minRating;
    });

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating-desc':
          return (b.rating?.average || 0) - (a.rating?.average || 0);
        case 'rating-asc':
          return (a.rating?.average || 0) - (b.rating?.average || 0);
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'premiered-desc':
          return (b.premiered || '').localeCompare(a.premiered || '');
        case 'premiered-asc':
          return (a.premiered || '').localeCompare(b.premiered || '');
        default:
          return 0;
      }
    });

    onFilterChange(filtered);
  }, [selectedGenre, sortBy, minRating, series]);

  const handleReset = () => {
    setSelectedGenre('all');
    setSortBy('name');
    setMinRating(0);
  };

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h3>🔍 Filtros y Ordenación</h3>
        <button className="reset-button" onClick={handleReset}>
          Resetear
        </button>
      </div>

      <div className="filters-grid">
        {/* Filtro por género */}
        <div className="filter-group">
          <label htmlFor="genre-select">Género:</label>
          <select
            id="genre-select"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="filter-select"
          >
            <option value="all">Todos los géneros</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Ordenar por */}
        <div className="filter-group">
          <label htmlFor="sort-select">Ordenar por:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="name-asc">Nombre (A-Z)</option>
            <option value="name-desc">Nombre (Z-A)</option>
            <option value="rating-desc">Rating (Mayor a menor)</option>
            <option value="rating-asc">Rating (Menor a mayor)</option>
            <option value="premiered-desc">Más recientes</option>
            <option value="premiered-asc">Más antiguas</option>
          </select>
        </div>

        {/* Rating mínimo */}
        <div className="filter-group">
          <label htmlFor="rating-slider">
            Rating mínimo: ⭐ {minRating}
          </label>
          <input
            id="rating-slider"
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            className="rating-slider"
          />
        </div>
      </div>

      <div className="filter-info">
        Mostrando {series.length} series
      </div>
    </div>
  );
};

export default Filters;