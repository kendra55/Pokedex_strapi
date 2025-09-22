import React from 'react';
import '../components/componentscss/teamsCard.css'

const TeamsCard = ({ team }) => {
  return (
    <div className={`team-card ${team.typePrincipal}`}>
  <h2>{team.Nom_equipe}</h2>
  <p>{team.Description[0].children[0].text}</p>
  <div className="team-pokemons">
    {team.Pokemons.map((p, i) => (
      <div key={i} className="team-pokemon">
        <img src={p.image} alt={p.name} />
        <p>{p.name} (Lvl {p.level})</p>
      </div>
    ))}
  </div>
</div>
  );
};

export default TeamsCard;
