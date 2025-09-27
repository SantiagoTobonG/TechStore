import React from 'react';
import './Hero.css';
import { LuTruck, LuShieldCheck, LuRefreshCw } from 'react-icons/lu';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>La Mejor Tecnología al Mejor Precio</h1>
          <p>
            Descubre nuestra amplia selección de productos tecnológicos de última
            generación. Desde smartphones hasta laptops, tenemos todo lo que
            necesitas para estar conectado.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Ver Productos</button>
            <button className="btn btn-secondary">Ofertas Especiales</button>
          </div>
          <div className="hero-features">
            <div className="feature-item">
              <LuTruck size={24} />
              <div>
                Envío Gratis <span>En compras +$50</span>
              </div>
            </div>
            <div className="feature-item">
              <LuShieldCheck size={24} />
              <div>
                Garantía <span>1 año incluido</span>
              </div>
            </div>
            <div className="feature-item">
              <LuRefreshCw size={24} />
              <div>
                Devoluciones <span>30 días</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/hero-image.jpg" alt="Tech Store" />
        </div>
      </div>
    </section>
  );
};

export default Hero;