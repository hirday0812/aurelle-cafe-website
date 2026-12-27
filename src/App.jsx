import Navbar from "./components/Navbar1";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Experience from "./components/Experience1";
import Gallery from "./components/Gallery";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Menu />
        <Experience />
        <Gallery />

        <section id="visit" className="placeholder-section">
          <h2>Visit AURELLE</h2>
        </section>
      </main>
    </>
  );
}

export default App;
