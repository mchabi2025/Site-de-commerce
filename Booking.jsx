import React, { useState } from "react";

const HOURS = ["10:00", "11:00", "13:00", "14:00", "15:00"];

function Booking() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !service || !date || !hour) {
      alert("Merci de remplir tous les champs et de choisir une heure.");
      return;
    }
    const formattedDate = new Date(date).toLocaleDateString("fr-CA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    setConfirmation(
      `${name}, votre rendez-vous pour "${service}" est prévu le ${formattedDate} à ${hour} à VéloPro Atelier, 123 Rue du Cycliste, Ottawa.`
    );
  };

  return (
    <div className="booking-wrapper">
      <div className="booking-header">
        <h2>Prendre rendez-vous</h2>
        <small>Pour un entretien complet ou une réparation spécifique</small>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="booking-grid">
          <div>
            <label>Votre nom</label>
            <input
              type="text"
              placeholder="Ex. Clara Bouchard"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Service</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Choisissez un service</option>
              <option value="Entretien complet">Entretien complet</option>
              <option value="Réglage des freins">Réglage des freins</option>
              <option value="Réglage des vitesses">Réglage des vitesses</option>
              <option value="Changement de pneu">Changement de pneu</option>
            </select>
          </div>

          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label>Heure</label>
            <div className="hours">
              {HOURS.map((h) => (
                <button
                  type="button"
                  key={h}
                  className={
                    "hour-btn" + (hour === h ? " selected" : "")
                  }
                  onClick={() => setHour(h)}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="booking-actions">
          <button type="submit" className="btn-confirm">
            Confirmer le rendez-vous
          </button>
        </div>
      </form>

      {confirmation && (
        <div className="confirmation">
          <strong>Votre rendez-vous est confirmé ! ✅</strong>
          <p>{confirmation}</p>
        </div>
      )}
    </div>
  );
}

export default Booking;
