import React, { useState, useEffect } from "react";
import axios from "axios";
import PokemonCard from "../assets/Components/PokemonCard";

export default function ListePokemon() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupère toutes les équipes depuis Strapi
        const res = await axios.get("http://localhost:1337/api/equipes?populate=*");
        const allPokemons = res.data.data.flatMap((equipe) => equipe.attributes.Pokemons);
        setPokemons(allPokemons);
      } catch (err) {
        console.error("Erreur lors de la récupération des Pokémon :", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="d-flex flex-wrap justify-content-center gap-4">
      {pokemons.length > 0 ? (
        pokemons.map((pokemon, index) => (
          <PokemonCard key={index} pokemon={pokemon} />
        ))
      ) : (
        <p>Aucun Pokémon trouvé...</p>
      )}
    </div>
  );
}
