import Navbar from "./components/Navbar1";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="placeholder-section">
          <p>WELCOME TO AURELLE</p>
          <h1>A little pause. A better everyday.</h1>
        </section>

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
