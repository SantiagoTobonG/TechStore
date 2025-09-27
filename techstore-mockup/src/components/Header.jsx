import React from 'react';
import { FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">TechStore</h1>
        <nav className="main-nav">
          <ul>
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Productos</a></li>
            <li><a href="#">Ofertas</a></li>
            <li><a href="#">Marcas</a></li>
            <li><a href="#">Soporte</a></li>
          </ul>
        </nav>
        <div className="header-icons">
          <FaSearch />
          <FaUser />
          <div className="cart-icon">
            <FaShoppingCart />
            <span className="cart-count">2</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;