import React from 'react';

// Rasmlarni to'g'ri ulash
import lavash from '../../assets/icons/images/lavash.svg';
import burger from '../../assets/icons/images/burger.svg';
import shaurma from '../../assets/icons/images/shaurma.svg';
import ichimliklar from '../../assets/icons/images/ichimliklar.svg';
import tovuqliLavash from '../../assets/icons/images/tovuqli-Lavash.svg';

export default function Sidebar({ activeCategory, setActiveCategory }) {
  const categories = [
    { id: 'lavash', name: 'Lavashlar', icon: lavash },
    { id: 'shaurma', name: 'Shaurmala', icon: shaurma },
    { id: 'burger', name: 'Burgerlar', icon: burger },
    { id: 'ichimliklar', name: 'Ichimliklar', icon: ichimliklar },
    { id: 'tovuqlilavash', name: 'Tovuqli Lavash', icon: tovuqliLavash }
  ];

  return (
    <div className="sidebar-menu-wrapper">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`sidebar-menu-item ${activeCategory === cat.id ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat.id)}
        >
          <img src={cat.icon} alt={cat.name} className="sidebar-item-icon" />
          <span className="sidebar-item-text">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
