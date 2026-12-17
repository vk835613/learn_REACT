export default function ProductCard({ image, title, price }) {
  return (
    <div className="product">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>${price}</p>
    </div>
  );
}