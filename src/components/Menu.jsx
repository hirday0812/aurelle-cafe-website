import { useState } from "react";
import "./Menu.css";

const menuData = {
  Coffee: [
    {
      name: "Espresso",
      description: "Rich, bold and beautifully balanced.",
      price: 120,
    },
    {
      name: "Cappuccino",
      description: "Espresso with steamed milk and soft foam.",
      price: 180,
    },
    {
      name: "Cafe Latte",
      description: "Smooth espresso with creamy steamed milk.",
      price: 190,
    },
    {
      name: "Mocha",
      description: "A comforting blend of coffee and chocolate.",
      price: 210,
    },
  ],

  Bakery: [
    {
      name: "Butter Croissant",
      description: "Flaky, golden and freshly baked.",
      price: 150,
    },
    {
      name: "Chocolate Croissant",
      description: "Buttery pastry filled with rich chocolate.",
      price: 180,
    },
    {
      name: "Cinnamon Roll",
      description: "Soft, sweet and gently spiced.",
      price: 170,
    },
  ],

  Desserts: [
    {
      name: "Chocolate Truffle Cake",
      description: "Layers of rich chocolate indulgence.",
      price: 220,
    },
    {
      name: "New York Cheesecake",
      description: "Classic creamy cheesecake with a buttery base.",
      price: 240,
    },
    {
      name: "Brownie",
      description: "A warm, fudgy chocolate favourite.",
      price: 160,
    },
  ],
};

function Menu() {
  const [activeCategory, setActiveCategory] = useState("Coffee");

  return (
    <section id="menu" className="menu-section">
      <div className="menu-heading">
        <span className="menu-eyebrow">A TASTE OF AURELLE</span>
        <h2>
          Made to be <em>savoured.</em>
        </h2>
        <p>
          Thoughtfully prepared coffee, freshly baked treats and little moments
          of indulgence.
        </p>
      </div>

      <div className="menu-tabs">
        {Object.keys(menuData).map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "menu-tab active" : "menu-tab"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-items">
        {menuData[activeCategory].map((item) => (
          <div className="menu-item" key={item.name}>
            <div className="menu-item-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>

            <span className="menu-price">₹{item.price}</span>
          </div>
        ))}
      </div>

      <p className="menu-note">
        All prices shown are illustrative demo prices.
      </p>
    </section>
  );
}

export default Menu;
