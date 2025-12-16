// File: src/App.jsx

import React from 'react';
import { ThemeProvider } from './context/ThemeContext'; // Asumsi ini ada
import { UserProvider } from './context/UserContext'; // Asumsi ini ada
import { CartProvider } from './context/CartContext';
import Header from './context/Header';
import Home from './context/Home';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <div className="app">
            <Header />
            <Home />
          </div>
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;