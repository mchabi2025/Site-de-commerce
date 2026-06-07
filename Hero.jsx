import React from "react";

function Hero({ onSeeInfos }) {
  return (
    <div className="hero">
      <h1>Réparation de vélos rapide et professionnelle</h1>
      <p>Ouvert 7 jours — visites sans rendez-vous acceptées.</p>
      <button className="btn-primary" onClick={onSeeInfos}>
        Voir les informations
      </button>
    </div>
  );
}

export default Hero;
