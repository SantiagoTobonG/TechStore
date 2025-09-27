import React from 'react';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-column">
          <h4>TechStore</h4>
          <p>
            Tu tienda de confianza para productos tecnológicos de última generación.
            Calidad garantizada y los mejores precios del mercado.
          </p>
          <p>(555) 987-6543</p>
          <p>info@techstore.com</p>
          <p>Centro Comercial Tech Plaza</p>
        </div>
        <div className="footer-column">
          <h4>Categorías</h4>
          <ul>
            <li><a href="#">Smartphones</a></li>
            <li><a href="#">Laptops</a></li>
            <li><a href="#">Gaming</a></li>
            <li><a href="#">Audio</a></li>
            <li><a href="#">Accesorios</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Soporte</h4>
          <ul>
            <li><a href="#">Centro de Ayuda</a></li>
            <li><a href="#">Garantías</a></li>
            <li><a href="#">Devoluciones</a></li>
            <li><a href="#">Información de Envíos</a></li>
            <li><a href="#">Contactar Soporte</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Síguenos</h4>
                    <div className="social-icons">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </div>
          <ul>
            <li><a href="#">Pago Seguro</a></li>
            <li><a href="#">Envío Rapido</a></li>
            <li><a href="#">Soporte 24/7</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>© 2025 TechStore. Todos los derechos reservados.</p>
          <div className="footer-legal">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos y Condiciones</a>
            <a href="#">Política de Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;