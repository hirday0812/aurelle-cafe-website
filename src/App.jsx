import Navbar from "./components/Navbar1";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Experience from "./components/Experience1";
import Gallery from "./components/Gallery";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero already has its own entrance animation */}
        <Hero />

        <ScrollReveal>
          <About />
        </ScrollReveal>

        <ScrollReveal>
          <Menu />
        </ScrollReveal>

        <ScrollReveal>
          <Experience />
        </ScrollReveal>

        <ScrollReveal>
          <Gallery />
        </ScrollReveal>

        <ScrollReveal>
          <Visit />
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}

export default App;
