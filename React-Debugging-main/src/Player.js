import React from "react";
import { ListGroup, Card } from "react-bootstrap"; 

const Player = ({ player }) => {
  return (
    <div>
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={player.image} style={{width:'90%',height:'370px', object:'cover'}}/>

        <Card.Body>
          <Card.Title></Card.Title> 
          <Card.Text></Card.Text> 
        </Card.Body>

        <ListGroup className="list-group-flush" >
          <ListGroup.Item>Nom: {player.nom}</ListGroup.Item> 
          <ListGroup.Item>Equipe: {player.equipe}</ListGroup.Item> 
          <ListGroup.Item>Nationalité: {player.nationalite}</ListGroup.Item> 
          <ListGroup.Item>Numéro: {player.numero}</ListGroup.Item> 
          <ListGroup.Item>Age: {player.age}</ListGroup.Item> 
        </ListGroup>
      </Card>
      

    </div>

  );
};

Player.defaultProps = {name: "Nom inconnu",
  team: "Équipe inconnue",
  nationality: "Nationalité inconnue",
  number: "Non défini",
  age: "Âge non défini",imageUrl: "https://via.placeholder.com/150"};

export default Player;