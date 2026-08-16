import React from 'react';
import lavashImage from '../assets/images/lavash.svg'; // Lavash rasm manzili
import burgerImage from '../assets/images/burger.svg'; // Burger rasm manzili
import shaurmaImage from '../assets/images/shaurma.svg'; // Shaurma rasm manzili
import ichimliklarImage from '../assets/images/ichimliklar.svg'; // Ichimliklar rasm manzili
import tovuqliLavashImage from '../assets/images/tovuqli-Lavash.svg'; // Tovuqli Lavash rasm manzili

export default function Sidebar({ activeCategory, setActiveCategory }) {
  const categories = [
    { id: 'lavash', name: ' Lavash', image: lavashImage },
    { id: 'shaurma', name: ' Shaurma', image: shaurmaImage},
    { id: 'burger', name: 'Burgerlar', image: burgerImage },
    { id: 'ichimliklar', name: ' Ichimliklar', image: ichimliklarImage },
    { id: 'tovuqli-Lavash', name: 'Tovuqli Lavash', image: tovuqliLavashImage },
  ];

  return (
    <aside className="sidebar">
      <h3>Menyu</h3>
      <ul>
        {categories.map((cat) => (
          <li
            key={cat.id}
            className={activeCategory === cat.id ? 'active' : ''}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
            <img src={cat.image} alt={cat.name} />
            <img src={cat.image} alt={cat.name} />
          </li>
        ))}
      </ul>
    </aside>
  );
}