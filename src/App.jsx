import { Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';

// Import the main components/pages we will build
import HomePage from './pages/HomePage';
import ProductDetailFromPage from './pages/ProductDetailFromPage';
import CartPage from './pages/CartPage';

// Component that will appear on every page
import Header from './components/Header';

function App() {
  return (
    <ProductProvider> {/* <-- Wrap everything with the Provider */}
      <div className="App">
        <Header />

        {/* The Routes component determines which Page component to render based on the URL */}
        <Routes>
          {/* Route for the home page (/) */}
          <Route path="/" element={<HomePage />} />

          {/* Route for a specific product detail (/product/:id) */}
          {/* The :id is a URL parameter, which we will use later */}
          <Route path="/product/:id" element={<ProductDetailFromPage />} />

          {/* Route for the cart page (/cart) */}
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </ProductProvider>
  )
}

export default App;


