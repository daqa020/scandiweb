import React from 'react';
import { CartContext } from '../context/CartContext';

/**
 * HOC to inject cart context into class components.
 * This is a functional HOC (allowed per task rules).
 */
export function withCart(Component) {
  function WithCartWrapper(props) {
    return (
      <CartContext.Consumer>
        {(cartContext) => <Component {...props} cart={cartContext} />}
      </CartContext.Consumer>
    );
  }

  WithCartWrapper.displayName = `WithCart(${Component.displayName || Component.name || 'Component'})`;
  return WithCartWrapper;
}
