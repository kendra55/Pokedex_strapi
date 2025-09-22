import React from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import '../components/componentscss/pokemonCard.css'


const PokemonCard = ({ pokemon }) => {
  const types = pokemon.type.includes('/') ? pokemon.type.split('/') : [pokemon.type];

   return (
    <Card
      className={`text-center shadow-sm pokemon-card ${types[0]}`} 
      style={{ width: "16rem" }}
    >
      <Card.Img
        variant="top"
        src={pokemon.image}
        alt={pokemon.name}
        style={{ height: '150px', objectFit: 'contain', marginTop: '10px' }}
      />
      <Card.Body>
        <Card.Title className="text-capitalize">
          <strong>{pokemon.name}</strong>
        </Card.Title>
        <div className="mb-2">
          {types.map((t) => (
            <Badge key={t} className={`me-1 type-badge ${t}`}>
              {t}
            </Badge>
          ))}
        </div>
        <Link to={`/pokemon/${pokemon.name}`}>
          <Button className="pokemon-btn w-100 ">Détails</Button>
        </Link>
      </Card.Body>
    </Card>
  );
};

export default PokemonCard