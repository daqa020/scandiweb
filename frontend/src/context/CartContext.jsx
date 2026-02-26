import React, { Component, createContext } from 'react';
import { generateCartItemKey } from '../utils/helpers';

export const CartContext = createContext(null);

const CART_STORAGE_KEY = 'scandiweb_cart';

export class CartProvider extends Component {
  constructor(props) {
    super(props);

    // Restore from localStorage
    let savedItems = [];
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        savedItems = JSON.parse(stored);
      }
    } catch (e) {
      // ignore corrupt storage
    }

    this.state = {
      cartItems: savedItems,
      isCartOpen: false,
    };
  }

  saveToStorage = (items) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // ignore
    }
  };

  addToCart = (product, selectedAttributes) => {
    this.setState((prevState) => {
      const key = generateCartItemKey(product.id, selectedAttributes);
      const existingIndex = prevState.cartItems.findIndex(
        (item) => item.key === key
      );

      let newItems;
      if (existingIndex >= 0) {
        // Increment quantity
        newItems = prevState.cartItems.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item
        newItems = [
          ...prevState.cartItems,
          { product, selectedAttributes, quantity: 1, key },
        ];
      }

      this.saveToStorage(newItems);
      return { cartItems: newItems, isCartOpen: true };
    });
  };

  updateQuantity = (key, delta) => {
    this.setState((prevState) => {
      let newItems = prevState.cartItems
        .map((item) => {
          if (item.key === key) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null; // Mark for removal
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(Boolean);

      this.saveToStorage(newItems);
      return { cartItems: newItems };
    });
  };

  clearCart = () => {
    this.saveToStorage([]);
    this.setState({ cartItems: [], isCartOpen: false });
  };

  toggleCart = () => {
    this.setState((prevState) => ({ isCartOpen: !prevState.isCartOpen }));
  };

  closeCart = () => {
    this.setState({ isCartOpen: false });
  };

  getItemCount = () => {
    return this.state.cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  getTotal = () => {
    return this.state.cartItems.reduce((total, item) => {
      const price = item.product.prices?.[0]?.amount || 0;
      return total + price * item.quantity;
    }, 0);
  };

  getCurrencySymbol = () => {
    const firstItem = this.state.cartItems[0];
    return firstItem?.product?.prices?.[0]?.currency?.symbol || '$';
  };

  render() {
    const value = {
      cartItems: this.state.cartItems,
      isCartOpen: this.state.isCartOpen,
      addToCart: this.addToCart,
      updateQuantity: this.updateQuantity,
      clearCart: this.clearCart,
      toggleCart: this.toggleCart,
      closeCart: this.closeCart,
      getItemCount: this.getItemCount,
      getTotal: this.getTotal,
      getCurrencySymbol: this.getCurrencySymbol,
    };

    return (
      <CartContext.Provider value={value}>
        {this.props.children}
      </CartContext.Provider>
    );
  }
}
