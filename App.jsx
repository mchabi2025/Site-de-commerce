import React, { useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Infos from "./components/Infos";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

function App() {
  const accueilRef = useRef(null);
  const infosRef = useRef(null);
  const reservationRef = useRef(null);

  const scrollTo = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header
        onAccueil={() => scrollTo(accueilRef)}
        onInfos={() => scrollTo(infosRef)}
        onReservation={() => scrollTo(reservationRef)}
      />
      <main>
        <section ref={accueilRef} id="accueil">
          <Hero onSeeInfos={() => scrollTo(infosRef)} />
        </section>
        <section ref={infosRef} id="infos">
          <Infos />
        </section>
        <section ref={reservationRef} id="reservation">
          <Booking />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
