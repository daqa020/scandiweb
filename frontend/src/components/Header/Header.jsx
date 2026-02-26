import { Component } from 'react';
import { Link } from 'react-router-dom';
import { withRouter } from '../../hoc/withRouter';
import { withCart } from '../../hoc/withCart';
import CartOverlay from '../CartOverlay/CartOverlay';
import { graphqlRequest } from '../../graphql/client';
import { GET_CATEGORIES } from '../../graphql/queries';
import styles from './Header.module.css';

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      categories: [],
    };
  }

  async componentDidMount() {
    try {
      const data = await graphqlRequest(GET_CATEGORIES);
      this.setState({ categories: data.categories || [] });
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  }

  handleCategoryClick = (e, categoryName) => {
    const { cart } = this.props;
    cart.closeCart();
  };

  getCurrentCategory() {
    const { location } = this.props;
    const path = location.pathname;
    if (path === '/') return 'all';
    if (path.startsWith('/product/')) return '';
    return path.slice(1);
  }

  render() {
    const { cart } = this.props;
    const { categories } = this.state;
    const currentCategory = this.getCurrentCategory();
    const itemCount = cart.getItemCount();

    return (
      <header className={styles.header}>
        <nav className={styles.nav}>
          {categories.map((cat) => {
            const isActive = currentCategory === cat.name;
            return (
              <Link
                key={cat.name}
                to={`/${cat.name}`}
                className={`${styles.categoryLink} ${isActive ? styles.active : ''}`}
                data-testid={isActive ? 'active-category-link' : 'category-link'}
                onClick={(e) => this.handleCategoryClick(e, cat.name)}
              >
                {cat.name.toUpperCase()}
              </Link>
            );
          })}
        </nav>

        <div className={styles.logo}>
          <svg width="33" height="31" viewBox="0 0 33 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30.0222 23.6646C30.0494 23.983 29.8009 24.2566 29.4846 24.2566H27.6605C27.3586 24.2566 27.1025 24.0108 27.0736 23.7005L26.6518 19.1475C26.6229 18.8372 26.3668 18.5765 26.0649 18.5765H24.1596C23.8577 18.5765 23.5765 18.8372 23.5765 19.1475L23.1547 23.7005C23.1258 24.0108 22.8697 24.2566 22.5678 24.2566H20.7437C20.4274 24.2566 20.1789 23.983 20.2061 23.6646L21.6816 7.01503C21.7088 6.69662 21.9573 6.42303 22.2736 6.42303H28.0225C28.3388 6.42303 28.5873 6.69662 28.6145 7.01503L30.0222 23.6646Z" fill="#1DCF65"/>
            <path d="M25.1441 9.51746H25.0798C24.9272 9.51746 24.8041 9.64056 24.8041 9.7932V13.1629C24.8041 13.3156 24.9272 13.4387 25.0798 13.4387H25.1441C25.2967 13.4387 25.4198 13.3156 25.4198 13.1629V9.7932C25.4198 9.64056 25.2967 9.51746 25.1441 9.51746Z" fill="#1DCF65"/>
            <path d="M16.4505 24.3659C16.4505 24.5765 16.2399 24.7272 16.0465 24.6465L0.467529 18.2062C0.159765 18.0774 0 17.7914 0 17.4832V0.773798C0 0.477498 0.306718 0.27894 0.573437 0.399074L16.1524 7.23441C16.3458 7.3196 16.4505 7.51816 16.4505 7.74156V24.3659Z" fill="#5ECE7B"/>
            <path d="M16.4504 7.74145V24.3658C16.4504 24.5765 16.6611 24.7271 16.8545 24.6464L32.4334 18.2061C32.7412 18.0773 32.901 17.7913 32.901 17.4831V0.773685C32.901 0.477385 32.5943 0.278827 32.3275 0.398961L16.7486 7.23429C16.5552 7.31949 16.4504 7.51805 16.4504 7.74145Z" fill="#5ECE7B" fillOpacity="0.75"/>
          </svg>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.cartButton}
            data-testid="cart-btn"
            onClick={() => cart.toggleCart()}
            type="button"
          >
            <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.5613 3.87695C19.1822 3.31348 18.5197 2.96973 17.7691 2.96973H5.35352L4.96973 1.09863C4.86523 0.589844 4.41211 0.208008 3.89258 0.208008H1.17676C0.535156 0.208008 0.015625 0.727539 0.015625 1.36914C0.015625 2.01074 0.535156 2.53027 1.17676 2.53027H2.95117L5.30176 13.4463C5.40625 13.9551 5.85938 14.3369 6.37891 14.3369H16.2139C16.732 14.3369 17.1875 13.9551 17.2891 13.4463L19.6396 2.53027C19.7646 1.98633 19.5613 1.43262 19.5613 1.43262V3.87695Z" fill="#1D1F22"/>
              <path d="M8.44727 18.9033C9.44922 18.9033 10.2617 18.0908 10.2617 17.0889C10.2617 16.0869 9.44922 15.2744 8.44727 15.2744C7.44531 15.2744 6.63281 16.0869 6.63281 17.0889C6.63281 18.0908 7.44531 18.9033 8.44727 18.9033Z" fill="#1D1F22"/>
              <path d="M14.6826 18.9033C15.6846 18.9033 16.4971 18.0908 16.4971 17.0889C16.4971 16.0869 15.6846 15.2744 14.6826 15.2744C13.6807 15.2744 12.8682 16.0869 12.8682 17.0889C12.8682 18.0908 13.6807 18.9033 14.6826 18.9033Z" fill="#1D1F22"/>
            </svg>
            {itemCount > 0 && (
              <span className={styles.cartBadge}>{itemCount}</span>
            )}
          </button>
        </div>

        {cart.isCartOpen && <CartOverlay />}
        {cart.isCartOpen && (
          <div className={styles.overlay} onClick={() => cart.closeCart()} />
        )}
      </header>
    );
  }
}

export default withRouter(withCart(Header));
