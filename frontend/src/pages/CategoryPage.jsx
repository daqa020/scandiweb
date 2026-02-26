import { Component } from 'react';
import { withRouter } from '../hoc/withRouter';
import ProductCard from '../components/ProductCard/ProductCard';
import { graphqlRequest } from '../graphql/client';
import { GET_PRODUCTS } from '../graphql/queries';
import styles from './CategoryPage.module.css';

class CategoryPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [],
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.loadProducts();
  }

  componentDidUpdate(prevProps) {
    const prevCategory = prevProps.params?.category;
    const currentCategory = this.props.params?.category;
    if (prevCategory !== currentCategory) {
      this.loadProducts();
    }
  }

  async loadProducts() {
    const category = this.props.params?.category || 'all';
    this.setState({ loading: true, error: null });

    try {
      const data = await graphqlRequest(GET_PRODUCTS, { category });
      this.setState({ products: data.products || [], loading: false });
    } catch (error) {
      console.error('Failed to load products:', error);
      this.setState({ error: error.message, loading: false });
    }
  }

  render() {
    const { products, loading, error } = this.state;
    const category = this.props.params?.category || 'all';
    const displayName = category.charAt(0).toUpperCase() + category.slice(1);

    if (loading) {
      return (
        <div className={styles.page}>
          <h1 className={styles.categoryName}>{displayName}</h1>
          <p className={styles.loading}>Loading...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.page}>
          <h1 className={styles.categoryName}>{displayName}</h1>
          <p className={styles.error}>Error: {error}</p>
        </div>
      );
    }

    return (
      <div className={styles.page}>
        <h1 className={styles.categoryName}>{displayName}</h1>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    );
  }
}

export default withRouter(CategoryPage);
