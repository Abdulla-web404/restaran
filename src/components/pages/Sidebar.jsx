import React from 'react';

import lavash from '../../assets/icons/images/lavash.svg';
import burger from '../../assets/icons/images/burger.svg';
import shaurma from '../../assets/icons/images/shaurma.svg';
import ichimliklar from '../../assets/icons/images/ichimliklar.svg';
import tovuqliLavash from '../../assets/icons/images/tovuqli-Lavash.svg';

export default function Sidebar({ activeCategory, setActiveCategory, favCount }) {
  // Asosiy doimiy bo'limlar
  const categories = [
    { id: 'lavash', name: 'Lavashlar', icon: lavash },
    { id: 'shaurma', name: 'Shaurmala', icon: shaurma },
    { id: 'burger', name: 'Burgerlar', icon: burger },
    { id: 'ichimliklar', name: 'Ichimliklar', icon: ichimliklar },
    { id: 'tovuqlilavash', name: 'Tovuqli Lavash', icon: tovuqliLavash }
  ];

  // SHART: Agar layk bosilgan bo'lsa, ro'yxatning ENG BOSHIGA (tepasiga) qo'shish
  if (favCount > 0) {
    categories.unshift({ id: 'favorites', name: `Yoqtirilganlar (${favCount})`, icon: '❤️' });
  }

  return (
    <div className="sidebar-menu-wrapper">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`sidebar-menu-item ${activeCategory === cat.id ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat.id)}
        >
          {cat.id === 'favorites' ? (
            <span style={{ fontSize: '20px', marginRight: '10px' }}>{cat.icon}</span>
          ) : (
            <img src={cat.icon} alt={cat.name} className="sidebar-item-icon" />
          )}
          <span className="sidebar-item-text">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
