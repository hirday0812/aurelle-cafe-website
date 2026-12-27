import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import "./Visit.css";

function Visit() {
  return (
    <section id="visit" className="visit-section">
      <div className="visit-heading">
        <span className="visit-eyebrow">COME SAY HELLO</span>

        <h2>
          Your next coffee break <em>starts here.</em>
        </h2>

        <p>
          Good coffee, warm conversations and a little time for yourself. We'd
          love to welcome you.
        </p>
      </div>

      <div className="visit-content">
        <div className="visit-info">
          <div className="visit-detail">
            <MapPin size={22} />
            <div>
              <h3>Find us</h3>
              <p>Greater Noida, Uttar Pradesh, India</p>
            </div>
          </div>

          <div className="visit-detail">
            <Clock size={22} />
            <div>
              <h3>Opening hours</h3>
              <p>Monday – Sunday</p>
              <p>9:00 AM – 10:00 PM</p>
            </div>
          </div>

          <div className="visit-detail">
            <Phone size={22} />
            <div>
              <h3>Call us</h3>
              <p>Contact number coming soon</p>
            </div>
          </div>

          <div className="visit-actions">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="visit-button primary"
            >
              <MessageCircle size={17} />
              WhatsApp enquiry
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Greater+Noida%2C+Uttar+Pradesh%2C+India"
              target="_blank"
              rel="noreferrer"
              className="visit-button secondary"
            >
              Get directions
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="visit-image">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
            alt="Warm and inviting cafe seating area"
          />

          <div className="visit-image-label">
            <span>A LITTLE PAUSE</span>
            <h3>We'll save you a seat.</h3>
          </div>
        </div>
      </div>

      <p className="visit-demo-note">
        AURELLE is a fictional portfolio concept. Location, opening hours and
        contact details are illustrative.
      </p>
    </section>
  );
}

export default Visit;
