import { ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            AURELLE<span>.</span>
          </a>

          <p>
            A little pause.
            <br />A better everyday.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#about">Our Story</a>
          <a href="#menu">Our Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit Us</a>
        </div>

        <div className="footer-social">
          <h3>Stay connected</h3>

          <p>Good coffee is better when shared.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AURELLE Café. Demo website concept.</p>

        <a href="#home" className="footer-top-link">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
