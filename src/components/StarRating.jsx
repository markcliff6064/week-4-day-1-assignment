function StarRating({ rating, maxStars = 5 }) {
  // Create an array with maxStars items, then choose a filled or empty star.
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    if (i <= rating) {
      stars.push('★');
    } else {
      stars.push('☆');
    }
  }

  return <p className="star-rating" aria-label={`${rating} out of ${maxStars} stars`}>{stars.join('')}</p>;
}

export default StarRating;
