import axios from 'axios';

const STRAPI_API = 'http://localhost:1337/api';

export const getTeams = () => {
  return axios.get(`${STRAPI_API}/teams?populate=*`);
};
