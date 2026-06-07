import React from "react";

function Infos() {
  return (
    <div>
      <h2>Informations pratiques</h2>
      <div className="info-grid">
        <div className="info-card">
          <h3>Heures d'ouverture</h3>
          <p>Lundi – Vendredi : 9h – 19h</p>
          <p>Samedi – Dimanche : 10h – 17h</p>
        </div>
        <div className="info-card">
          <h3>Adresse</h3>
          <p>123 Rue du Cycliste, Ottawa</p>
          <div className="map-placeholder">
            Carte Google Maps (placeholder)
          </div>
        </div>
        <div className="info-card">
          <h3>Sans rendez-vous</h3>
          <p>Nous acceptons les visites sans rendez-vous aujourd'hui.</p>
          <span className="badge">Visites sans rendez-vous acceptées</span>
        </div>
      </div>
    </div>
  );
}

export default Infos;
