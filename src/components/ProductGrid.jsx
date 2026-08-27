import { useProducts } from '../context/useProducts';
import ProductCard from './ProductCard';

// Component that takes no props, but uses the context hook
const ProductGrid = () => {
  // Access the entire array of products from the context
  const { products } = useProducts();

  if (!products || products.length === 0) {
    return <div>No products available at the moment.</div>;
  }

  return (
    <div className="product-grid">
      {/* Use the map function to iterate over the products array */}
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
