import Navbar from "./components/Navbar1";
import Hero from "./components/Hero";
import About from "./components/About";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />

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
