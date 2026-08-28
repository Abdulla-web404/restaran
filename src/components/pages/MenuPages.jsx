/* eslint-disable */
import React, { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';

export default function MenuPage() {
  const menuData = {
    lavash: [
      { id: 1, name: "Original katta lavash", price: 32000, oldPrice: 40000, img: "https://oqtepalavash.uz" },
      { id: 2, name: "Tandir lavash", price: 39000, oldPrice: 45000, img: "https://oqtepalavash.uz" }
    ],
    shaurma: [{ id: 3, name: "Shaurma klassik", price: 28000, oldPrice: 33000, img: "https://oqtepalavash.uz" }],
    burger: [
      { id: 5, name: "Cheeseburger", price: 26000, oldPrice: 30000, img: "https://oqtepalavash.uz" },
      { id: 6, name: "Kichik burger", price: 23000, oldPrice: 27000, img: "https://oqtepalavash.uz" }
    ],
    ichimliklar: [
      { id: 7, name: "Pepsi 0.5L", price: 9000, img: "https://oqtepalavash.uz" },
      { id: 8, name: "Mohito qulupnay", price: 8000, img: "https://oqtepalavash.uz" }
    ],
    tovuqlilavash: [{ id: 9, name: "Tovuqli katta lavash", price: 30000, oldPrice: 35000, img: "https://oqtepalavash.uz" }]
  };

  const [activeCategory, setActiveCategory] = useState('lavash');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpire, setCardExpire] = useState('');

  const toggleLike = (product) => {
    setFavorites(prev => {
      const isExist = prev.some(item => item.id === product.id);
      const updated = isExist ? prev.filter(item => item.id !== product.id) : [...prev, product];
      if (updated.length === 0 && activeCategory === 'favorites') setActiveCategory('lavash');
      return updated;
    });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(item => item.id === product.id);
      return exist ? prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => {
      const item = prev.find(i => i.id === productId);
      return item && item.quantity === 1 ? prev.filter(i => i.id !== productId) : prev.map(i => i.id === productId ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isFavorite = (productId) => favorites.some(item => item.id === productId);
  const allProducts = Object.values(menuData).flat();

  const filteredProducts = searchQuery.trim() !== '' 
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())) 
    : (activeCategory === 'favorites' ? favorites : menuData[activeCategory] || []);

  return (
    <div className="oqtepa-site-wrapper" style={{ fontFamily: 'sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      
      {/* NAVBAR KOMPONENTI CHAQIRILISHI */}
      <Navbar 
        totalPrice={totalPrice}
        totalItemsCount={totalItemsCount}
        showCartMenu={showCartMenu}
        setShowCartMenu={setShowCartMenu}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* STRUKTURA FAQAT BIR MARTA YOZILADI */}
      <div className="main-content-layout" style={{ display: 'flex', marginTop: '30px', padding: '0 40px', gap: '30px' }}>
        {/* Sidebar paneli */}
        <aside style={{ width: '240px', flexShrink: 0 }}>
          <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} favCount={favorites.length} />
        </aside>

        {/* Mahsulotlar paneli */}
        <main style={{ flexGrow: 1 }}>
          <h2 style={{ textTransform: 'uppercase', marginBottom: '20px', fontSize: '24px', color: '#333' }}>
            {activeCategory}
          </h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {filteredProducts.map(product => (
              <div key={product.id} style={{ 
                border: '1px solid #eee', 
                padding: '20px', 
                borderRadius: '12px', 
                width: '220px', 
                position: 'relative',
                backgroundColor: '#fff',
                boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <span onClick={() => toggleLike(product)} style={{ position: 'absolute', top: '15px', right: '15px', cursor: 'pointer', fontSize: '18px' }}>
                  {isFavorite(product.id) ? '❤️' : '🤍'}
                </span>
                <div style={{ minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center', marginBottom: '15px' }}>
                  <h4 style={{ margin: '0 0 8px 0', color: '#333', fontSize: '16px' }}>{product.name}</h4>
                  <p style={{ margin: 0, fontWeight: 'bold', color: '#e31212', fontSize: '15px' }}>
                    {product.price.toLocaleString()} so'm
                  </p>
                </div>
                <button onClick={() => addToCart(product)} style={{ 
                  background: '#e31212', 
                  color: '#fff', 
                  border: 'none', 
                  padding: '8px 15px', 
                  borderRadius: '6px', 
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  width: '100%'
                }}>
                  Qo'shish
                </button>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <p style={{ color: '#666' }}>Ushbu bo'limda mahsulotlar topilmadi.</p>
            )}
          </div>
        </main>
      </div>

      {/* SAVAT PANELI */}
      {showCartMenu && (
        <div style={{ position: 'fixed', top: 0, right: 0, width: '350px', height: '100%', background: '#fff', boxShadow: '-5px 0 25px rgba(0,0,0,0.15)', padding: '30px 20px', zIndex: 999, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: '0 0 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Savatingiz 
            <span onClick={() => setShowCartMenu(false)} style={{ cursor: 'pointer', fontSize: '20px', color: '#999' }}>✕</span>
          </h3>
          {cart.length === 0 ? <p style={{ color: '#666' }}>Savat hozircha bo'sh</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ flexGrow: 1, overflowY: 'auto', marginBottom: '20px' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f5f5f5' }}>
                    <div style={{ maxWidth: '60%' }}>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{item.name}</span>
                      <div style={{ fontSize: '12px', color: '#666' }}>{(item.price * item.quantity).toLocaleString()} so'm</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button onClick={() => removeFromCart(item.id)} style={{ border: '1px solid #ddd', background: '#fff', width: '24px', height: '24px', borderRadius: '4px', cursor: 'pointer' }}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => addToCart(item)} style={{ border: '1px solid #ddd', background: '#fff', width: '24px', height: '24px', borderRadius: '4px', cursor: 'pointer' }}>+</button>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '2px solid #eee', paddingTop: '20px', marginBottom: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '18px' }}>
                  <b>Jami:</b>
                  <b style={{ color: '#e31212' }}>{totalPrice.toLocaleString()} so'm</b>
                </div>
                <button onClick={() => { setShowCartMenu(false); setIsModalOpen(true); setStep(1); }} style={{ width: '100%', padding: '12px', background: '#e31212', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}>
                  Buyurtma berish
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

