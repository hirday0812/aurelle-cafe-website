import { ArrowUpRight, ArrowDown } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Left: Hero content */}
      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="hero-dot"></span>
          YOUR NEIGHBOURHOOD CAFÉ
        </p>

        <h1>
          A little pause.
          <br />
          <span>A better everyday.</span>
        </h1>

        <p className="hero-description">
          Thoughtfully brewed coffee, freshly baked treats, and a space that
          feels just like your own. Come in, slow down, and stay a little
          longer.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="hero-primary-btn">
            Explore our menu
            <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="hero-secondary-btn">
            Discover our story
          </a>
        </div>

        <div className="hero-note">
          <span>GOOD COFFEE</span>
          <span className="hero-separator">·</span>
          <span>FRESHLY BAKED</span>
          <span className="hero-separator">·</span>
          <span>GOOD COMPANY</span>
        </div>
      </div>

      {/* Right: Hero image */}
      <div className="hero-visual">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85"
          alt="Freshly brewed coffee in a warm café setting"
          className="hero-image"
        />

        <div className="hero-image-label">
          <span>MADE WITH CARE</span>
          <span>ALWAYS SERVED WARM.</span>
        </div>

        <div className="hero-scroll">
          <ArrowDown size={15} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
