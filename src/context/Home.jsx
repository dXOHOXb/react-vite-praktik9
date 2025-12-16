// File: src/pages/Home.jsx

import React from 'react';
import { useTheme } from './ThemeContext';
import ProductList from './ProductList';
import Cart from './Cart';
import UserProfile from './UserProfile';

const Home = () => {
  const { theme } = useTheme();

  return (
    <div className={`home-page ${theme}`}>
      <div className="container">
        <div className="main-content">
          <ProductList />
        </div>

        <div className="sidebar">
          <UserProfile />
          <Cart />
        </div>
      </div>
    </div>
  );
};

export default Home;