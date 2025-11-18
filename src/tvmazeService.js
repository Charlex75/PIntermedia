const API_BASE_URL = 'https://api.tvmaze.com';

//Series
export const getAllShows = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/shows`);
    if (!response.ok) {
      throw new Error('Error al obtener las series');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en getAllShows:', error);
    throw error;
  }
};

//Detalle de una serie por ID
export const getShowById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/shows/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener la serie con ID ${id}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en getShowById:', error);
    throw error;
  }
};

//Series por nombre
export const searchShows = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/search/shows?q=${query}`);
    if (!response.ok) {
      throw new Error('Error al buscar series');
    }
    const data = await response.json();
    // La API devuelve un array de objetos con {score, show}
    // Extraemos solo los shows
    return data.map(item => item.show);
  } catch (error) {
    console.error('Error en searchShows:', error);
    throw error;
  }
};