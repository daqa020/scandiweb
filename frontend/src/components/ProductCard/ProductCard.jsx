import { Component } from 'react';
import { Link } from 'react-router-dom';
import { withRouter } from '../../hoc/withRouter';
import { withCart } from '../../hoc/withCart';
import { formatPrice, toKebabCase } from '../../utils/helpers';
import styles from './ProductCard.module.css';

class ProductCard extends Component {
  handleQuickShop = (e) => {
    e.stopPropagation();
    const { product, cart } = this.props;

    if (!product.inStock) return;

    // Default attributes: first item in each attribute
    const defaultAttributes = {};
    if (product.attributes) {
      product.attributes.forEach((attr) => {
        if (attr.items && attr.items.length > 0) {
          defaultAttributes[attr.id] = attr.items[0].value;
        }
      });
    }

    cart.addToCart(product, defaultAttributes);
  };

  render() {
    const { product } = this.props;
    const price = product.prices?.[0];
    const mainImage = product.gallery?.[0];
    const nameKebab = toKebabCase(product.name);

    return (
      <Link
        to={`/product/${product.id}`}
        className={`${styles.card} ${!product.inStock ? styles.outOfStock : ''}`}
        data-testid={`product-${nameKebab}`}
      >
        <div className={styles.imageContainer}>
          <img
            src={mainImage}
            alt={product.name}
            className={styles.image}
          />

          {!product.inStock && (
            <div className={styles.outOfStockOverlay}>
              <span>OUT OF STOCK</span>
            </div>
          )}

          {product.inStock && (
            <button
              className={styles.quickShopBtn}
              onClick={this.handleQuickShop}
              type="button"
              aria-label="Quick shop"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.4736 5.44859C23.0186 4.77059 22.2286 4.36159 21.3356 4.36159H7.07758L6.61958 2.12559C6.49558 1.51759 5.95358 1.06159 5.33358 1.06159H2.16558C1.40158 1.06159 0.785578 1.68559 0.785578 2.44159C0.785578 3.19759 1.40958 3.82159 2.16558 3.82159H4.25358L7.05758 17.0136C7.18158 17.6216 7.72358 18.0776 8.34358 18.0776H19.4556C19.9636 18.0776 20.4196 17.7426 20.5436 17.2436L23.7496 5.44859C23.8736 4.89059 23.6636 4.23259 23.4736 4.23259V5.44859Z" fill="white"/>
                <path d="M10.8584 23.1016C11.9084 23.1016 12.7584 22.2516 12.7584 21.2016C12.7584 20.1516 11.9084 19.3016 10.8584 19.3016C9.80844 19.3016 8.95844 20.1516 8.95844 21.2016C8.95844 22.2516 9.80844 23.1016 10.8584 23.1016Z" fill="white"/>
                <path d="M17.3896 23.1016C18.4396 23.1016 19.2896 22.2516 19.2896 21.2016C19.2896 20.1516 18.4396 19.3016 17.3896 19.3016C16.3396 19.3016 15.4896 20.1516 15.4896 21.2016C15.4896 22.2516 16.3396 23.1016 17.3896 23.1016Z" fill="white"/>
              </svg>
            </button>
          )}
        </div>

        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>
          {price
            ? formatPrice(price.amount, price.currency.symbol)
            : '$0.00'}
        </p>
      </Link>
    );
  }
}

export default withRouter(withCart(ProductCard));
