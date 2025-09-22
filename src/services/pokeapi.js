import axios from 'axios';

const POKE_API = 'https://pokeapi.co/api/v2';

export const getPokemonList = (limit = 20, offset = 0) => {
  return axios.get(`${POKE_API}/pokemon?limit=${limit}&offset=${offset}`);
};

export const getPokemonDetails = (name) => {
  return axios.get(`${POKE_API}/pokemon/${name}`);
};
