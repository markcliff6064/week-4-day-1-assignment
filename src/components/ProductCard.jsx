import StarRating from './StarRating';

function ProductCard({ image, name, price, rating, inStock }) {
  return (
    <div className={`product-card ${inStock ? '' : 'out-of-stock'}`}>
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />

        {/* Only show this badge when the product is not available. */}
        {!inStock && <span className="stock-badge">Out of Stock</span>}
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p className="price">KES {price.toLocaleString('en-KE')}</p>

        {/* Reuse the StarRating component instead of writing the stars again. */}
        <StarRating rating={rating} />

        {/* The button is disabled when inStock is false. */}
        <button type="button" disabled={!inStock}>
          {inStock ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
