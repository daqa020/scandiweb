import { Component } from 'react';
import { withCart } from '../../hoc/withCart';
import AttributeSelector from '../AttributeSelector/AttributeSelector';
import Toast from '../Toast/Toast';
import { formatPrice, toKebabCase } from '../../utils/helpers';
import { graphqlRequest } from '../../graphql/client';
import { CREATE_ORDER } from '../../graphql/queries';
import styles from './CartOverlay.module.css';

class CartOverlay extends Component {
  constructor(props) {
    super(props);
    this.state = {
      toast: null,
    };
  }

  showToast(message, type = 'success') {
    this.setState({ toast: { message, type } });
  }

  hideToast = () => {
    this.setState({ toast: null });
  };

  handlePlaceOrder = async () => {
    const { cart } = this.props;
    const { cartItems } = cart;

    if (cartItems.length === 0) return;

    const items = cartItems.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      selectedAttributes: Object.entries(item.selectedAttributes || {}).map(
        ([attrId, value]) => ({
          attributeSetId: attrId,
          attributeItemValue: value,
        })
      ),
    }));

    try {
      await graphqlRequest(CREATE_ORDER, { items });
      cart.clearCart();
      this.showToast('Order placed successfully!', 'success');
    } catch (error) {
      console.error('Failed to place order:', error);
      this.showToast('Failed to place order. Please try again.', 'error');
    }
  };

  render() {
    const { cart } = this.props;
    const { cartItems } = cart;
    const { toast } = this.state;
    const itemCount = cart.getItemCount();
    const total = cart.getTotal();
    const currencySymbol = cart.getCurrencySymbol();

    return (
      <div className={styles.cartOverlay} data-testid="cart-overlay">
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={this.hideToast}
          />
        )}
        <h3 className={styles.title}>
          <span className={styles.titleBold}>My Bag,</span>{' '}
          {itemCount === 1 ? '1 Item' : `${itemCount} Items`}
        </h3>

        <div className={styles.itemsList}>
          {cartItems.map((item) => {
            const price = item.product.prices?.[0];
            return (
              <div key={item.key} className={styles.cartItem}>
                <div className={styles.itemDetails}>
                  <h4 className={styles.itemName}>{item.product.name}</h4>
                  <p className={styles.itemPrice}>
                    {price
                      ? formatPrice(price.amount, price.currency.symbol)
                      : '$0.00'}
                  </p>

                  {item.product.attributes?.map((attr) => (
                    <AttributeSelector
                      key={attr.id}
                      attribute={attr}
                      selectedValue={item.selectedAttributes?.[attr.id]}
                      selectable={false}
                      testIdPrefix="cart-item-attribute"
                    />
                  ))}
                </div>

                <div className={styles.itemActions}>
                  <button
                    className={styles.qtyButton}
                    data-testid="cart-item-amount-increase"
                    onClick={() => cart.updateQuantity(item.key, 1)}
                    type="button"
                  >
                    +
                  </button>
                  <span
                    className={styles.qtyValue}
                    data-testid="cart-item-amount"
                  >
                    {item.quantity}
                  </span>
                  <button
                    className={styles.qtyButton}
                    data-testid="cart-item-amount-decrease"
                    onClick={() => cart.updateQuantity(item.key, -1)}
                    type="button"
                  >
                    -
                  </button>
                </div>

                <div className={styles.itemImage}>
                  <img
                    src={item.product.gallery?.[0]}
                    alt={item.product.name}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalValue} data-testid="cart-total">
            {formatPrice(total, currencySymbol)}
          </span>
        </div>

        <button
          className={`${styles.placeOrderBtn} ${
            cartItems.length === 0 ? styles.disabled : ''
          }`}
          onClick={this.handlePlaceOrder}
          disabled={cartItems.length === 0}
          type="button"
        >
          PLACE ORDER
        </button>
      </div>
    );
  }
}

export default withCart(CartOverlay);
