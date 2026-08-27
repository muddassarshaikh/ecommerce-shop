import { useProducts } from '../context/useProducts';

const ProductCard = ({ product }) => {
  // Use the hook to access the global state functions
  const { addToCart } = useProducts();

  const handleAddToCart = () => {
    // We pass the product object and a fixed quantity of 1 for simplicity
    addToCart(product, 1);
    alert(`${product.name} added to cart! (Check console for confirmation)`);
  };

  return (
    <div className="product-card">
      <img
        src={`/assets/${product.id}.jpg`}
        alt={product.name}
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <div className="card-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <button onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
