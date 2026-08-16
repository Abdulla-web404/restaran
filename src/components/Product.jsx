import React from 'react';


export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      <img src={item.img} alt={item.name} />
      <h4>{item.name}</h4>
      <p className="price">{item.price}</p>
      <button className="add-btn">Qo'shish</button>
    </div>
  );
}