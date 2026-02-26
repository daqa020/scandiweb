import { Component } from 'react';
import styles from './ProductGallery.module.css';

class ProductGallery extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
    };
  }

  handleThumbnailClick = (index) => {
    this.setState({ currentIndex: index });
  };

  handlePrev = () => {
    this.setState((prevState) => ({
      currentIndex:
        prevState.currentIndex === 0
          ? this.props.images.length - 1
          : prevState.currentIndex - 1,
    }));
  };

  handleNext = () => {
    this.setState((prevState) => ({
      currentIndex:
        prevState.currentIndex === this.props.images.length - 1
          ? 0
          : prevState.currentIndex + 1,
    }));
  };

  render() {
    const { images } = this.props;
    const { currentIndex } = this.state;

    if (!images || images.length === 0) return null;

    return (
      <div className={styles.gallery} data-testid="product-gallery">
        <div className={styles.thumbnails}>
          {images.map((img, index) => (
            <button
              key={index}
              className={`${styles.thumbnail} ${
                index === currentIndex ? styles.activeThumbnail : ''
              }`}
              onClick={() => this.handleThumbnailClick(index)}
              type="button"
            >
              <img src={img} alt={`Thumbnail ${index + 1}`} />
            </button>
          ))}
        </div>

        <div className={styles.mainImage}>
          <img src={images[currentIndex]} alt="Product" />

          {images.length > 1 && (
            <>
              <button
                className={`${styles.arrow} ${styles.arrowLeft}`}
                onClick={this.handlePrev}
                type="button"
                aria-label="Previous image"
              >
                &#8249;
              </button>
              <button
                className={`${styles.arrow} ${styles.arrowRight}`}
                onClick={this.handleNext}
                type="button"
                aria-label="Next image"
              >
                &#8250;
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
}

export default ProductGallery;
