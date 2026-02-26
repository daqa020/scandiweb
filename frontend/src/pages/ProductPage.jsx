import { Component } from 'react';
import { withRouter } from '../hoc/withRouter';
import { withCart } from '../hoc/withCart';
import ProductGallery from '../components/ProductGallery/ProductGallery';
import AttributeSelector from '../components/AttributeSelector/AttributeSelector';
import HtmlParser from '../components/HtmlParser/HtmlParser';
import { graphqlRequest } from '../graphql/client';
import { GET_PRODUCT } from '../graphql/queries';
import { formatPrice } from '../utils/helpers';
import styles from './ProductPage.module.css';

class ProductPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      product: null,
      selectedAttributes: {},
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.loadProduct();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.params?.id !== this.props.params?.id) {
      this.loadProduct();
    }
  }

  async loadProduct() {
    const { id } = this.props.params;
    this.setState({ loading: true, error: null });

    try {
      const data = await graphqlRequest(GET_PRODUCT, { id });
      this.setState({
        product: data.product,
        selectedAttributes: {},
        loading: false,
      });
    } catch (error) {
      console.error('Failed to load product:', error);
      this.setState({ error: error.message, loading: false });
    }
  }

  handleAttributeSelect = (attributeId, value) => {
    this.setState((prevState) => ({
      selectedAttributes: {
        ...prevState.selectedAttributes,
        [attributeId]: value,
      },
    }));
  };

  handleAddToCart = () => {
    const { product, selectedAttributes } = this.state;
    const { cart } = this.props;

    if (!product || !product.inStock) return;
    if (!this.allAttributesSelected()) return;

    cart.addToCart(product, selectedAttributes);
  };

  allAttributesSelected() {
    const { product, selectedAttributes } = this.state;
    if (!product || !product.attributes) return true;
    return product.attributes.every(
      (attr) => selectedAttributes[attr.id] !== undefined
    );
  }

  render() {
    const { product, selectedAttributes, loading, error } = this.state;

    if (loading) {
      return <div className={styles.page}><p className={styles.loading}>Loading...</p></div>;
    }

    if (error || !product) {
      return <div className={styles.page}><p className={styles.error}>Product not found</p></div>;
    }

    const price = product.prices?.[0];
    const canAddToCart = product.inStock && this.allAttributesSelected();

    return (
      <div className={styles.page}>
        <div className={styles.content}>
          <div className={styles.gallerySection}>
            <ProductGallery images={product.gallery || []} />
          </div>

          <div className={styles.detailsSection}>
            <h1 className={styles.productName}>{product.name}</h1>

            {product.attributes?.map((attr) => (
              <AttributeSelector
                key={attr.id}
                attribute={attr}
                selectedValue={selectedAttributes[attr.id]}
                onSelect={this.handleAttributeSelect}
                selectable={true}
                testIdPrefix="product-attribute"
              />
            ))}

            <div className={styles.priceSection}>
              <h4 className={styles.priceLabel}>PRICE:</h4>
              <p className={styles.priceValue}>
                {price
                  ? formatPrice(price.amount, price.currency.symbol)
                  : '$0.00'}
              </p>
            </div>

            <button
              className={`${styles.addToCartBtn} ${
                !canAddToCart ? styles.disabled : ''
              }`}
              data-testid="add-to-cart"
              onClick={this.handleAddToCart}
              disabled={!canAddToCart}
              type="button"
            >
              ADD TO CART
            </button>

            <div
              className={styles.description}
              data-testid="product-description"
            >
              <HtmlParser html={product.description} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(withCart(ProductPage));
