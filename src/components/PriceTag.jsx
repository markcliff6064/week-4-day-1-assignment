function PriceTag({ price, currency = 'KES', discount }) {
  // toLocaleString adds commas, for example 1500 becomes 1,500.
  const formattedPrice = price.toLocaleString('en-KE');

  // If there is no discount, only show the normal price.
  if (!discount) {
    return <p className="price">{currency} {formattedPrice}</p>;
  }

  // Calculate the new price after subtracting the discount percentage.
  const discountedPrice = price - (price * discount) / 100;

  return (
    <div className="price-tag">
      <strong className="discounted-price">
        {currency} {discountedPrice.toLocaleString('en-KE')}
      </strong>
      <span className="old-price">
        {currency} {formattedPrice}
      </span>
      <span className="discount-text">(-{discount}%)</span>
    </div>
  );
}

export default PriceTag;
