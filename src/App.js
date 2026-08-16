import React from 'react';
// Navbar qayerdaligini aytdingiz, shuning uchun uni to'g'ri import qilamiz
import Navbar from './components/Navbar'; 

// MenuPage faqat BIR MARTA import qilinishi shart:
import MenuPage from './components/MenuPage'; 

function App() {
  return (
    <div className="App">
      {/* Yuqoridagi navigatsiya paneli (Logotip va linklar) */}
      <Navbar /> 
      
      {/* Pastdagi chap tomonlama menyu va mahsulotlar */}
      <MenuPage />
    </div>
  );
}

export default App;