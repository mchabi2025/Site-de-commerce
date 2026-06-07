import React from "react";

function Header({ onAccueil, onInfos, onReservation }) {
  return (
    <header className="header">
      <div className="logo">VéloPro Atelier</div>
      <nav>
        <button onClick={onAccueil}>Accueil</button>
        <button onClick={onInfos}>Infos</button>
        <button className="btn-nav" onClick={onReservation}>
          Prendre rendez-vous
        </button>
      </nav>
    </header>
  );
}

export default Header;
