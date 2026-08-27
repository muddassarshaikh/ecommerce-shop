import { createContext, useState } from 'react';

// 1. Create the Context object
const ProductContext = createContext();

// 2. Create the Provider component
export const ProductProvider = ({ children }) => {
  // State to hold the list of products
  const [products, setProducts] = useState([
    { id: 'p1', name: 'Ergonomic Keyboard', price: 89.99, description: 'Mechanical keys for comfort.' },
    { id: 'p2', name: 'Wireless Mouse', price: 29.99, description: 'High DPI precision.' },
    { id: 'p3', name: '4K Monitor', price: 349.99, description: 'Crisp resolution for professionals.' },
  ]);

  // Function to simulate fetching product details by ID
  const getProductById = (id) => {
    return products.find(product => product.id === id);
  };

  // Function for adding an item to the cart (we will fully implement this in Step 3)
  const addToCart = (product, quantity) => {
    console.log(`Added ${quantity} of ${product.name} to cart.`);
    // Future logic: Update cart state
    setProducts(prevProducts => {
      // Here you might want to update the product's stock or other properties
      return prevProducts.map(p => 
        p.id === product.id ? { ...p, stock: (p.stock || 10) - quantity } : p
      );
    });
  };

  // Value that all consuming components will receive
  const contextValue = {
    products,
    getProductById,
    addToCart,
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

// 3. Custom Hook for easy consumption (Best Practice)
// export const useProducts = () => {
//   return useContext(ProductContext);
// };
