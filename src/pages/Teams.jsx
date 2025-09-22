import React, { useState, useEffect } from "react";
import axios from "axios";
import TeamsCard from "../components/Teamcard";
import { Form, Button } from "react-bootstrap";
import '../pages/pagescss.css/teams.css'

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [pokemonName, setPokemonName] = useState("");
  const [pokemonType, setPokemonType] = useState("");
  const [pokemonLevel, setPokemonLevel] = useState(1);
  const [pokemonImage, setPokemonImage] = useState("");
  const [newTeamPokemons, setNewTeamPokemons] = useState([]);

  // Récupérer les équipes existantes
  const fetchTeams = async () => {
    try {
      const res = await axios.get("http://localhost:1337/api/teams");
      setTeams(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // Ajouter un Pokémon à la nouvelle équipe
  const addPokemon = () => {
    if (!pokemonName || !pokemonType || !pokemonImage) return;
    setNewTeamPokemons([
      ...newTeamPokemons,
      { name: pokemonName, type: pokemonType, level: pokemonLevel, image: pokemonImage },
    ]);
    setPokemonName("");
    setPokemonType("");
    setPokemonLevel(1);
    setPokemonImage("");
  };

  // Créer une équipe depuis le formulaire
  const createTeam = async () => {
    if (!name || !description || newTeamPokemons.length === 0) return;

    const payload = {
      data: {
        Nom_equipe: name,
        Description: [{ type: "paragraph", children: [{ text: description }] }],
        Pokemons: newTeamPokemons
      },
    };

    try {
      await axios.post("http://localhost:1337/api/teams", payload);
      setName("");
      setDescription("");
      setNewTeamPokemons([]);
      fetchTeams();
    } catch (err) {
      console.error("Erreur création équipe :", err.response?.data || err);
    }
  };


  return (
    <div className="container mt-4">
      <h2>Créer une nouvelle équipe</h2>
      <Form className="mb-4">
        <Form.Group className="mb-2">
          <Form.Label>Nom de l'équipe</Form.Label>
          <Form.Control value={name} onChange={e => setName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Description</Form.Label>
          <Form.Control value={description} onChange={e => setDescription(e.target.value)} />
        </Form.Group>

        <h5>Ajouter un Pokémon</h5>
        <Form.Group className="mb-2">
          <Form.Label>Nom</Form.Label>
          <Form.Control value={pokemonName} onChange={e => setPokemonName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Type</Form.Label>
          <Form.Control value={pokemonType} onChange={e => setPokemonType(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Niveau</Form.Label>
          <Form.Control type="number" value={pokemonLevel} onChange={e => setPokemonLevel(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Image URL</Form.Label>
          <Form.Control value={pokemonImage} onChange={e => setPokemonImage(e.target.value)} />
        </Form.Group>
        <Button variant="secondary" onClick={addPokemon} className="mb-3">
          Ajouter le Pokémon
        </Button>

        <div className="mb-3">
          <h6>Pokémons ajoutés :</h6>
          <ul>
            {newTeamPokemons.map((p, i) => (
              <li key={i}>{p.name} (Lvl {p.level})</li>
            ))}
          </ul>
        </div>

        <Button onClick={createTeam} className="mb-3">Créer l'équipe</Button>
      </Form>

      <h2>Équipes existantes</h2>
      <div className="d-flex flex-wrap gap-4">
        {teams.map(team => (
          <TeamsCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  );
};

export default TeamsPage;
