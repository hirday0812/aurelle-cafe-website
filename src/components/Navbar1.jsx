import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Brand logo */}
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          AURELLE<span>.</span>
        </a>

        {/* Navigation links */}
        <nav className={`nav-links ${isOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            Our Story
          </a>
          <a href="#menu" onClick={closeMenu}>
            Menu
          </a>
          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>
          <a href="#visit" onClick={closeMenu}>
            Visit
          </a>

          <a href="#visit" className="nav-book-mobile" onClick={closeMenu}>
            Book a Table <ArrowUpRight size={16} />
          </a>
        </nav>

        {/* Desktop booking button */}
        <a href="#visit" className="nav-book">
          Book a Table <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu button */}
        <button
          className="nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
