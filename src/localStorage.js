const FAVORITES_KEY = 'tvmaze_favorites';

/**
 * Obtiene la lista de favoritos del localStorage
 */
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error al obtener favoritos:', error);
    return [];
  }
};

/**
 * Guarda la lista de favoritos en localStorage
 */
export const saveFavorites = (favorites) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error al guardar favoritos:', error);
  }
};

/**
 * Añade una serie a favoritos
 */
export const addFavorite = (serie) => {
  try {
    const favorites = getFavorites();
    
    // Verificar que no esté ya en favoritos
    const exists = favorites.some(fav => fav.id === serie.id);
    if (exists) {
      console.log('La serie ya está en favoritos');
      return favorites;
    }
    
    const newFavorites = [...favorites, serie];
    saveFavorites(newFavorites);
    return newFavorites;
  } catch (error) {
    console.error('Error al añadir favorito:', error);
    return getFavorites();
  }
};

/**
 * Elimina una serie de favoritos
 */
export const removeFavorite = (serieId) => {
  try {
    const favorites = getFavorites();
    const newFavorites = favorites.filter(fav => fav.id !== serieId);
    saveFavorites(newFavorites);
    return newFavorites;
  } catch (error) {
    console.error('Error al eliminar favorito:', error);
    return getFavorites();
  }
};
export const isFavorite = (serieId) => {
  try {
    const favorites = getFavorites();
    return favorites.some(fav => fav.id === serieId);
  } catch (error) {
    console.error('Error al verificar favorito:', error);
    return false;
  }
};
export const clearFavorites = () => {
  try {
    localStorage.removeItem(FAVORITES_KEY);
  } catch (error) {
    console.error('Error al limpiar favoritos:', error);
  }
};