import { Coffee, Heart, Sparkles } from "lucide-react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-heading">
        <span className="experience-eyebrow">THE AURELLE EXPERIENCE</span>

        <h2>
          More than just <em>a coffee.</em>
        </h2>

        <p>
          A little warmth, a little comfort, and a place to slow down and enjoy
          the moment.
        </p>
      </div>

      <div className="experience-content">
        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
            alt="Warm and welcoming cafe interior"
          />

          <span className="experience-image-label">
            YOUR LITTLE CORNER OF COMFORT
          </span>
        </div>

        <div className="experience-details">
          <span className="experience-eyebrow">A SPACE TO BELONG</span>

          <h3>Made for the moments that matter.</h3>

          <p>
            Whether it's your morning coffee, an afternoon catch-up, or simply a
            quiet moment to yourself, AURELLE is a place where everyday moments
            feel a little more special.
          </p>

          <div className="experience-features">
            <div className="experience-feature">
              <Coffee size={22} />
              <div>
                <h4>Thoughtful coffee</h4>
                <p>Made with care, one cup at a time.</p>
              </div>
            </div>

            <div className="experience-feature">
              <Heart size={22} />
              <div>
                <h4>A welcoming space</h4>
                <p>Comfortable, calm and made for everyone.</p>
              </div>
            </div>

            <div className="experience-feature">
              <Sparkles size={22} />
              <div>
                <h4>Little indulgences</h4>
                <p>Freshly baked treats worth slowing down for.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
