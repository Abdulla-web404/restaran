import React, { useState } from 'react';
import Sidebar from './Sidebar';
// ProductCard o'rniga haqiqiy fayl nomi ya'ni Product yoziladi:
import ProductCard from './Product'; 

// Menu.css fayli papkada umuman yo'qligi sababli bu qatorni o'chirib tashlang yoki izohga olib qo'ying:
// import './Menu.css'; 

export default function MenuPage() {
  const menuData = {
    lavash: [
      { id: 1, name: "Orginal katta lavash", price: "32,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/aa44149a-db72-44ca-8749-18b7d87cb51e_small.png" },
      { id: 2, name: "Tandir lavash", price: "29,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/aa44149a-db72-44ca-8749-18b7d87cb51e_small.png" },
    ],
    shaurma: [
      { id: 3, name: "Shaurma klassik", price: "28,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/845fd3d0-b85e-44c0-9982-70408cc89337_small.png" },
      
    ],
    burger: [
      { id: 5, name: "Cheeseburger", price: "26,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/4cbefa22-4873-48c5-8f8a-8d4397b774ca_small.png" },
      { id: 6, name: "Kichik burger", price: "23,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/e4fd204b-be31-490e-859a-fcdfaf79a187_small.png" },
    ],
    ichimliklar: [
      { id: 7, name: "Pepsi 0.5L", price: "8,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/b7a6e769-64c2-4219-9468-4878314de0dd_small.png" },
      { id: 8, name: "Mohito qulupnay", price: "8,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/955be054-f5eb-4aff-a973-e3e1bb399e5a_small.png" },
    ],
    tovuqliLavash: [
      { id: 9, name: "Tovuqli katta lavash", price: "30,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/60d731b2-3678-4c0a-9276-3607926a886b_small.png" },
      { id: 10, name: "Tandir Tovuqli Lavash", price: "32,000 so'm", img: "https://cc.oqtepalavash.uz/api/image/60d731b2-3678-4c0a-9276-3607926a886b_small.png" },
    ],
  };

  const [activeCategory, setActiveCategory] = useState('lavash');

  return (
    <div className="menu-container">
      <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <main className="products-content">
        <h2 style={{ textTransform: 'uppercase' }}>{activeCategory}</h2>
        <div className="products-grid">
          {menuData[activeCategory].map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </main>
    </div>
  );
}
