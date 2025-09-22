import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Badge, Button, ProgressBar } from "react-bootstrap";
import axios from "axios";
import "../pages/pagescss.css/pokemonDetails.css"

const typeColors = {
  Feu: "#F08030",
  Eau: "#6890F0",
  Électrik: "#F8D030",
  Acier: "#B8B8D0",
};

const PokemonDetail = () => {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:1337/api/teams");
        const teams = res.data.data;

        let foundPokemon = null;
        for (let team of teams) {
          const poke = team.Pokemons.find(
            (p) => p.name.toLowerCase() === name.toLowerCase()
          );
          if (poke) {
            foundPokemon = poke;
            break;
          }
        }

        setPokemon(foundPokemon || null);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [name]);

  if (loading) return <div className="text-center mt-5">Chargement...</div>;
  if (!pokemon)
    return (
      <div className="text-center mt-5 text-danger">
        Pokémon non trouvé.
        <div className="mt-3">
          <Link to="/"><Button>Retour</Button></Link>
        </div>
      </div>
    );

  const types = pokemon.type.includes('/') ? pokemon.type.split('/') : [pokemon.type];

  return (
    <div className="container mt-5">
      <Card className="pokedex-card shadow-lg">
        <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="text-center mb-4 mb-md-0">
            <Card.Title className="fs-2 mb-3 text-capitalize">{pokemon.name}</Card.Title>
            <Card.Img
              variant="top"
              src={pokemon.image}
              alt={pokemon.name}
              style={{ width: "250px", margin: "0 auto" }}
            />
            <div className="my-3">
              <strong>Type(s) :</strong>
              <div>
                {types.map((t) => (
                  <Badge
                    key={t}
                    className="me-1"
                    style={{ backgroundColor: typeColors[t] || "#A8A878" }}
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
            <p><strong>Niveau :</strong> {pokemon.level}</p>
          </div>
          <div style={{ minWidth: "250px", width: "100%" }}>
            <h5 className="text-center mb-3">Statistiques (exemple)</h5>
            <ProgressBar
              now={pokemon.level * 3}
              max={100}
              label={`Niveau ${pokemon.level}`}
              className="mb-2"
              style={{ height: "25px" }}
            />
          </div>
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <Link to="/"><Button variant="secondary">Retour</Button></Link>
      </div>
    </div>
  );
};

export default PokemonDetail;
