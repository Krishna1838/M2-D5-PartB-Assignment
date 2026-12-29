function ProductCard({ name, price, category, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} width="80" />
      <h3>{name}</h3>
      <p>₹{price}</p>
      <p>{category}</p>
    </div>
  );
}

export default ProductCard;