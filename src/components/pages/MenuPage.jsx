import React, { useState } from 'react';
import Sidebar from './Sidebar.jsx';

export default function MenuPage() {
  const menuData = {
    lavash: [
      { id: 1, name: "Original katta lavash", price: 32000, oldPrice: 40000, img: "https://cc.oqtepalavash.uz/api/image/aa44149a-db72-44ca-8749-18b7d87cb51e_small.png" },
      { id: 2, name: "Tandir lavash", price: 39000, oldPrice: 45000, img: "https://cc.oqtepalavash.uz/api/image/9196c5d0-3449-43ec-b6b4-349846788392_small.png" }
    ],
    shaurma: [
      { id: 3, name: "Shaurma klassik", price: 28000, oldPrice: 33000, img: "https://cc.oqtepalavash.uz/api/image/845fd3d0-b85e-44c0-9982-70408cc89337_small.png" }
    ],
    burger: [
      { id: 5, name: "Cheeseburger", price: 26000, oldPrice: 30000, img: "https://cc.oqtepalavash.uz/api/image/e4fd204b-be31-490e-859a-fcdfaf79a187_small.png" },
      { id: 6, name: "Kichik burger", price: 23000, oldPrice: 27000, img: "https://cc.oqtepalavash.uz/api/image/4cbefa22-4873-48c5-8f8a-8d4397b774ca_small.png" }
    ],
    ichimliklar: [
      { id: 7, name: "Pepsi 0.5L", price: 9000, img: "https://cc.oqtepalavash.uz/api/image/b7a6e769-64c2-4219-9468-4878314de0dd_small.png" },
      { id: 8, name: "Mohito qulupnay", price: 8000, img: "https://cc.oqtepalavash.uz/api/image/955be054-f5eb-4aff-a973-e3e1bb399e5a_small.png" }
    ],
    tovuqlilavash: [
      { id: 9, name: "Tovuqli katta lavash", price: 30000, oldPrice: 35000, img: "https://cc.oqtepalavash.uz/api/image/60d731b2-3678-4c0a-9276-3607926a886b_small.png" }
    ]
  };

  const [activeCategory, setActiveCategory] = useState('lavash');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [showFavMenu, setShowFavMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLike = (product) => {
    setFavorites(prevFavs => {
      const isExist = prevFavs.find(item => item.id === product.id);
      if (isExist) {
        return prevFavs.filter(item => item.id !== product.id);
      }
      return [...prevFavs, product];
    });
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => {
      const item = prevCart.find(i => i.id === productId);
      if (item && item.quantity === 1) {
        return prevCart.filter(i => i.id !== productId);
      }
      return prevCart.map(i =>
        i.id === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isFavorite = (productId) => favorites.some(item => item.id === productId);

  // 1. HAMMA MAHSULOTLARNI BITTA MASSIVGA YIG'ISH
  const allProducts = Object.values(menuData).flat();

  // 2. QIDIRUV LOGIKASI: Agar qidiruv bo'sh bo'lsa faqat faol bo'limni, yozilgan bo'lsa hammasini qidiradi
  const filteredProducts = searchQuery.trim() === ''
    ? menuData[activeCategory]
    : allProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <div className="oqtepa-site-wrapper">
      
      {/* HEADER PANELI */}
      <header className="main-header">
        <div className="header-container">
          <div className="logo-brand">
            <span className="logo-text-bold">Oqtepa</span>
            <span className="logo-text-light">Lavash</span>
          </div>
          
          <div className="search-bar-wrapper">
            <input 
              type="text" 
              placeholder="Butun sayt bo'ylab qidirish..." 
              className="header-search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="header-buttons-group">
            <button className="header-fav-btn" onClick={() => { setShowFavMenu(!showFavMenu); setShowCartMenu(false); }}>
              ❤️ Sevimlilar <span className="fav-badge">{favorites.length}</span>
            </button>
            <button className="header-cart-btn" onClick={() => { setShowCartMenu(!showCartMenu); setShowFavMenu(false); }}>
              🛒 Savat <span className="cart-badge">{totalItemsCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ASOSIY BLOCK */}
      <div className="main-content-layout">
        
        <aside className="left-sidebar-nav">
          <div className="catalog-header-title">Menu</div>
          <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </aside>

        <main className="center-products-view">
          {/* Sarlavha qidiruvga qarab o'zgaradi */}
          <h2 className="section-main-title">
            {searchQuery.trim() === '' ? activeCategory.toUpperCase() : 'QIDIRUV NATIJALARI'}
          </h2>
          
          <div className="products-grid-layout">
            {filteredProducts && filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="oqtepa-card">
                  
                  <div className="price-badge-overlay">
                    <div className="current-badge-price">{product.price.toLocaleString()}</div>
                    {product.oldPrice && <div className="old-badge-price">{product.oldPrice.toLocaleString()}</div>}
                  </div>

                  <div className="card-like-icon" onClick={() => toggleLike(product)}>
                    {isFavorite(product.id) ? '❤️' : '🤍'}
                  </div>
                  
                  <div className="image-container-box">
                    <img src={product.img} alt={product.name} className="card-product-img" />
                  </div>
                  
                  <h3 className="card-product-name">{product.name}</h3>
                  <p className="card-product-price-bottom">{product.price.toLocaleString()} so'm</p>
                  
                  <button className="card-add-button" onClick={() => addToCart(product)}>
                    Qo'shish
                  </button>
                </div>
              ))
            ) : (
              <p className="no-products-found">Hech qanday mahsulot topilmadi 😕</p>
            )}
          </div>
        </main>

        {/* SEVIMLILAR PANEL */}
        {showFavMenu && (
          <div className="floating-cart-panel">
            <div className="floating-cart-header">
              <h3>Sevimlilar ❤️</h3>
              <button className="close-cart-panel" onClick={() => setShowFavMenu(false)}>✕</button>
            </div>
            {favorites.length === 0 ? (
              <p className="empty-panel-text">Sevimlilar ro'yxati bo'sh</p>
            ) : (
              <div className="panel-cart-wrapper">
                <div className="panel-items-list">
                  {favorites.map(item => (
                    <div key={item.id} className="panel-cart-item">
                      <div className="panel-item-info">
                        <h4>{item.name}</h4>
                        <p>{item.price.toLocaleString()} so'm</p>
                      </div>
                      <div className="panel-fav-actions">
                        <button className="fav-add-to-cart" onClick={() => addToCart(item)}>🛒</button>
                        <button className="fav-delete" onClick={() => toggleLike(item)}>❌</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SAVAT PANEL */}
        {showCartMenu && (
          <div className="floating-cart-panel">
            <div className="floating-cart-header">
              <h3>Savatingiz 🛒</h3>
              <button className="close-cart-panel" onClick={() => setShowCartMenu(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p className="empty-panel-text">Savat hozircha bo'sh</p>
            ) : (
              <div className="panel-cart-wrapper">
                <div className="panel-items-list">
                  {cart.map(item => (
                    <div key={item.id} className="panel-cart-item">
                      <div className="panel-item-info">
                        <h4>{item.name}</h4>
                        <p>{(item.price * item.quantity).toLocaleString()} so'm</p>
                      </div>
                      <div className="panel-item-actions">
                        <button onClick={() => removeFromCart(item.id)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => addToCart(item)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="panel-total-summary">
                  <h3>Jami: {totalPrice.toLocaleString()} so'm</h3>
                  <button className="panel-checkout-button">Buyurtma berish</button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
