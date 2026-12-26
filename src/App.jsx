import Navbar from "./components/Navbar1";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section id="about" className="placeholder-section">
          <h2>Our Story</h2>
        </section>

        <section id="menu" className="placeholder-section">
          <h2>Our Menu</h2>
        </section>

        <section id="gallery" className="placeholder-section">
          <h2>Our Gallery</h2>
        </section>

        <section id="visit" className="placeholder-section">
          <h2>Visit AURELLE</h2>
        </section>
      </main>
    </>
  );
}

export default App;
