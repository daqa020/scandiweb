import { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header/Header';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import './App.css';

class App extends Component {
  render() {
    return (
      <CartProvider>
        <BrowserRouter>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/all" replace />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/:category" element={<CategoryPage />} />
            </Routes>
          </main>
        </BrowserRouter>
      </CartProvider>
    );
  }
}

export default App;
