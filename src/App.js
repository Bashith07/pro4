import React, { useRef } from "react";
import "./App.css";

function App() {
  const homeRef = useRef(null);
  const wondersRef = useRef(null);
  const sportsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="App">
      {/* ===== Navbar ===== */}
      <nav className="navbar">
        <h2 className="logo">Seven Wonders</h2>
        <ul className="nav-links">
          <li onClick={() => scrollToSection(homeRef)}>Home</li>
          <li onClick={() => scrollToSection(wondersRef)}>Wonders</li>
          <li onClick={() => scrollToSection(sportsRef)}>Sports Highlights</li>
          <li onClick={() => scrollToSection(contactRef)}>Contact</li>
        </ul>
      </nav>

      {/* ===== Sections ===== */}
      <section ref={homeRef} id="home" className="section home">
        <h1>Welcome to Seven Wonders</h1>
        <p>
          Explore the magnificent wonders of the world and discover sports
          highlights around the globe!
        </p>
      </section>

      <section ref={wondersRef} id="wonders" className="section wonders">
        <h2>The Seven Wonders of the World</h2>
        <ul className="wonder-list">
          <li>Taj Mahal, India</li>
          <li>Great Wall of China, China</li>
          <li>Christ the Redeemer, Brazil</li>
          <li>Machu Picchu, Peru</li>
          <li>Chichen Itza, Mexico</li>
          <li>Roman Colosseum, Italy</li>
          <li>Petra, Jordan</li>
        </ul>
      </section>

      <section ref={sportsRef} id="sports" className="section sports">
        <h2>Sports Highlights</h2>
        <div className="news">
          <div className="news-item">
            <h3>🏏 Cricket World Cup</h3>
            <p>
              India dominates the latest World Cup with record-breaking
              performances and stunning victories.
            </p>
          </div>
          <div className="news-item">
            <h3>⚽ Football League</h3>
            <p>
              Exciting matches continue as the top teams battle for the
              championship.
            </p>
          </div>
          <div className="news-item">
            <h3>🎾 Tennis Open</h3>
            <p>
              The Tennis Grand Slam sees historic wins and intense matches from
              top players.
            </p>
          </div>
        </div>
      </section>

      <section ref={contactRef} id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>Email: info@sevenwonders.com</p>
        <p>Follow us for more amazing content!</p>
      </section>

      <footer className="footer">
        <p>© 2025 Seven Wonders | Designed with ❤️ by Nadeem</p>
      </footer>
    </div>
  );
}

export default App;