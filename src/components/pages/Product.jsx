import React, { useState } from 'react';

export default function ProductCard ({ product, onAddToCart }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      padding: '16px',
      width: '200px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      justify: 'space-between'
    }}>
      <div>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{product?.name || 'Mahsulot'}</h3>
        <p style={{ color: '#007bff', fontWeight: 'bold', margin: '0 0 12px 0' }}>
          {product?.price ? product.price.toLocaleString() : 0} so'm
        </p>
      </div>

      {/* LIKE va SAVAT TUGMALARI */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button 
          onClick={() => setIsLiked(!isLiked)}
          style={{ border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer' }}
        >
          {isLiked ? '❤️' : '🤍'}
        </button>

        <button 
          onClick={onAddToCart}
          style={{
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🛒 Qo'shish
        </button>
      </div>
    </div>
  );
};