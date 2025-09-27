import React from 'react';
import { FaStar } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ img, category, title, rating, price, oldPrice }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={img} alt={title} />
      </div>
      <div className="product-info">
        <p className="product-category">{category}</p>
        <h3 className="product-title">{title}</h3>
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} color={i < Math.round(rating) ? 'var(--star-color)' : '#e4e5e9'} />
          ))}
          <span>({rating})</span>
        </div>
        <div className="product-pricing">
          <span className="product-price">${price}</span>
          <span className="product-old-price">${oldPrice}</span>
        </div>
        <button className="btn btn-primary btn-add-cart">Agregar</button>
      </div>
    </div>
  );
};

export default ProductCard;