import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import './App.css';
import './components/Header.css';
import './components/Hero.css';
import './components/ProductCard.css';
import './components/Footer.css';

const products = [
  {
    id: 1,
    img: '/images/product-1.jpg',
    category: 'Smartphones',
    title: 'Smartphone Pro Max',
    rating: 4.8,
    price: 899.99,
    oldPrice: 999.99,
  },
  {
    id: 2,
    img: '/images/product-2.jpg',
    category: 'Gaming',
    title: 'Gaming Setup Complete',
    rating: 4.9,
    price: 1299.99,
    oldPrice: 1499.99,
  },
  {
    id: 3,
    img: '/images/product-3.jpg',
    category: 'Audio',
    title: 'Wireless Earbuds Pro',
    rating: 4.7,
    price: 199.99,
    oldPrice: 249.99,
  },
];

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <section className="featured-products">
          <div className="container">
            <h2>Productos Destacados</h2>
            <p>
              Descubre nuestros productos más populares con las mejores
              ofertas y tecnología de<br></br>vanguardia.
            </p>
            <br></br>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  img={product.img}
                  category={product.category}
                  title={product.title}
                  rating={product.rating}
                  price={product.price}
                  oldPrice={product.oldPrice}
                />
              ))}
            </div>
            <div className="view-all-container">
                <button className="btn btn-secondary">Ver Todos los Productos</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;