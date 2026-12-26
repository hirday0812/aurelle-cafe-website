import { ArrowUpRight, Coffee, Croissant, Heart } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      {/* Section heading */}
      <div className="about-heading">
        <p className="about-eyebrow">A LITTLE ABOUT US</p>
        <h2>
          More than coffee.
          <br />
          <span>A feeling of belonging.</span>
        </h2>
      </div>

      {/* Main content */}
      <div className="about-layout">
        {/* Image */}
        <div className="about-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
            alt="Warm and welcoming neighbourhood café interior"
            className="about-image"
          />

          <div className="about-image-caption">A PLACE TO FEEL AT HOME.</div>
        </div>

        {/* Story */}
        <div className="about-content">
          <p className="about-intro">
            At AURELLE, we believe the best moments are often the simplest.
          </p>

          <p className="about-description">
            A perfectly brewed cup of coffee, something freshly baked, and good
            company. Created as a welcoming neighbourhood café, AURELLE brings
            together thoughtful coffee, comforting flavours and a relaxed
            atmosphere.
          </p>

          <p className="about-description">
            Whether you're catching up with friends, taking a break between
            classes or enjoying a quiet afternoon, there's always a place for
            you here.
          </p>

          {/* Brand highlights */}
          <div className="about-highlights">
            <div className="about-highlight">
              <Coffee size={21} strokeWidth={1.5} />
              <span>Thoughtful coffee</span>
            </div>

            <div className="about-highlight">
              <Croissant size={21} strokeWidth={1.5} />
              <span>Freshly baked</span>
            </div>

            <div className="about-highlight">
              <Heart size={21} strokeWidth={1.5} />
              <span>Made with care</span>
            </div>
          </div>

          <a href="#menu" className="about-link">
            Discover our menu
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {/* Bottom brand statement */}
      <div className="about-bottom">
        <span>GOOD MOMENTS BEGIN WITH A LITTLE PAUSE.</span>
        <span>THAT'S THE AURELLE WAY.</span>
      </div>
    </section>
  );
}

export default About;
