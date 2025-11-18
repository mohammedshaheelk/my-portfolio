// src/components/Card.jsx
import React from "react";
import "./Card.css";

function Card({ title, description, image }) {
  return (
    <div className="card">
      <img className="card-img" src={image} alt={title} />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Card;
