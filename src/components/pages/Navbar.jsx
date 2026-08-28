import React, { useState } from 'react';

const Navbar = ({ totalPrice, totalItemsCount, showCartMenu, setShowCartMenu, searchQuery, setSearchQuery }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Ro'yxatdan o'tish:", { name, phone });
    alert(`Kod yuborildi: ${phone}`);
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Asosiy Header bloki - barcha elementlar tartib bilan joylashadi */}
      <header className="main-header" style={{ 
        background: '#e31212', 
        padding: '12px 40px', 
        color: '#fff', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        fontFamily: 'sans-serif'
      }}>
        {/* Chap tomon: Logo */}
        <div className="logo-brand" style={{ fontWeight: 'bold', fontSize: '22px', letterSpacing: '0.5px' }}>
          Oqtepa Lavash
        </div>

        {/* O'ng tomon: Qidiruv, Kirish va Savat bloki */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          
          {/* Qidiruv inputi */}
          <input 
            type="text" 
            placeholder="Qidirish..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            style={{ 
              padding: '8px 16px', 
              borderRadius: '20px', 
              border: 'none', 
              outline: 'none',
              width: '200px',
              fontSize: '14px'
            }} 
          />
          
          {/* Kirish tugmasi */}
          <button 
            onClick={() => setIsModalOpen(true)} 
            style={{ 
              background: 'rgba(255, 255, 255, 0.2)', 
              color: '#fff', 
              border: '1px solid #fff', 
              padding: '8px 20px', 
              borderRadius: '20px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              fontSize: '14px',
              transition: '0.2s'
            }}
          >
            Kirish
          </button>
          
          {/* Savat tugmasi */}
          <button 
            onClick={() => setShowCartMenu(!showCartMenu)} 
            style={{ 
              background: '#fff', 
              color: '#333', 
              border: 'none', 
              padding: '8px 20px', 
              borderRadius: '20px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            🛒 Savat ({totalItemsCount})
          </button>
        </div>
      </header>

      {/* RO'YXATDAN O'TISH MODAL OYNASI */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', 
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center', 
          alignItems: 'center',
          zIndex: 99999
        }}>
          <div style={{
            background: '#fff',
            padding: '30px',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            position: 'relative',
            boxSizing: 'border-box'
          }}>
            {/* Modalni yopish tugmasi to'g'rilandi */}
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                fontSize: '22px',
                cursor: 'pointer',
                color: '#999',
                lineHeight: '1'
              }}
            >
              ×
            </button>
            
            <h2 style={{ marginBottom: '20px', fontFamily: 'sans-serif', marginTop: '0', color: '#333' }}>Ro'yxatdan o'tish</h2>
            
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>  
                <input
                  type="text"
                  placeholder="Ismingiz"  
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    fontSize: '14px', 
                    fontFamily: 'sans-serif',
                    boxSizing: 'border-box'
                  }}
                /> 
              </div>
              <div style={{ marginBottom: '20px' }}>
                <input 
                  type="tel"
                  placeholder="Telefon raqamingiz"  
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    fontSize: '14px', 
                    fontFamily: 'sans-serif',
                    boxSizing: 'border-box'
                  }}
                /> 
              </div>
              <button 
                type="submit"
                style={{
                  background: '#e31212',
                  color: '#fff',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontFamily: 'sans-serif',
                  width: '100%'
                }}
              >
                Yuborish
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
