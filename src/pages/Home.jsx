import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "../components/pokemoncard";
import { Form } from "react-bootstrap";
import "../pages/pagescss.css/home.css"


const HomePage = () => {
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState("");

  const fetchTeams = async () => {
    try {
      const res = await axios.get("http://localhost:1337/api/teams");
      let data = res.data.data;

      if (search !== "") {     
  const lowerSearch = search.toLowerCase();
        data = data.filter((team) =>
          team.Nom_equipe.toLowerCase().includes(lowerSearch)  ||    
          team.Pokemons.some((poke) =>
          poke.name.toLowerCase().includes(lowerSearch)
    )
        );
      }

      setTeams(data);
    } catch (error) {
      console.error("Erreur de chargement :", error);
      setTeams([]);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [search]);

  return (
    <div className="d-flex flex-column align-items-center p-4 ">
      <Form.Control
        type="text"
        className="mb-4 col-10 col-md-6 text-dark"
        placeholder="🔍 Rechercher une équipe"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="d-flex flex-wrap justify-content-center gap-4 col-12 pokemon-grid">
        {teams.length > 0 ? (
          teams.map((team) => (
            <div key={team.id} className="team-card p-3 ">
              <h4>{team.Nom_equipe}</h4>
              <p>{team.Description[0]?.children[0]?.text || "Pas de description"}</p>
              <div className="d-flex gap-3 flex-wrap">
                {team.Pokemons.map((poke, index) => (
                  <PokemonCard key={index} pokemon={poke} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-danger fw-bold mt-4">Aucune équipe trouvée...</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
