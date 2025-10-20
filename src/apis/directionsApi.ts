
import axios from 'axios';

export const directionsApi = axios.create({
  baseURL: 'https://router.project-osrm.org/route/v1',
});


export default directionsApi;
