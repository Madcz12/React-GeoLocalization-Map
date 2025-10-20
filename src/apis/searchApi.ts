
import axios from 'axios';

// Configuración más simple para Nominatim
export const searchApi = axios.create({
  baseURL: 'https://nominatim.openstreetmap.org',
});


export default searchApi;
