import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85",
    title: "The AURELLE space",
    category: "OUR SPACE",
    className: "gallery-featured",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
    title: "Coffee moments",
    category: "OUR COFFEE",
    className: "",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    title: "Freshly baked",
    category: "FROM OUR OVEN",
    className: "",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    title: "Sweet indulgences",
    category: "OUR DESSERTS",
    className: "",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    title: "A little pause",
    category: "THE LITTLE THINGS",
    className: "",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-heading">
        <span className="gallery-eyebrow">A GLIMPSE OF AURELLE</span>

        <h2>
          Moments worth <em>remembering.</em>
        </h2>

        <p>
          From the first sip of coffee to the last bite of something sweet,
          here's a little look inside our world.
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item) => (
          <div className={`gallery-card ${item.className}`} key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <p className="gallery-note">A visual glimpse into the AURELLE concept.</p>
    </section>
  );
}

export default Gallery;
