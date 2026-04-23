import { useEffect,useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import ShopPage from './pages/ShopPage';
import LikedItemsPage from './pages/LikedItemsPage';
import ProductForm from './components/ProductForm';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

// Initial dummy data
// const initialProducts = [
//   {
//     id: "1",
//     name: "Wireless Noise-Cancelling Headphones",
//     price: 299.99,
//     category: "Electronics",
//     imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
//     description: "Premium sound quality with active noise cancellation and 30-hour battery life.",
//     isLiked: false
//   },
//   {
//     id: "2",
//     name: "Minimalist Leather Wallet",
//     price: 45.00,
//     category: "Accessories",
//     imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80",
//     description: "Slim, genuine leather wallet with RFID blocking technology.",
//     isLiked: true
//   },
//   {
//     id: "3",
//     name: "Smart Fitness Watch",
//     price: 199.50,
//     category: "Electronics",
//     imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
//     description: "Track your workouts, heart rate, and sleep with this sleek smartwatch.",
//     isLiked: false
//   },
//   {
//     id: "4",
//     name: "Organic Cotton T-Shirt",
//     price: 25.00,
//     category: "Clothing",
//     imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
//     description: "Ultra-soft, eco-friendly cotton t-shirt available in multiple colors.",
//     isLiked: false
//   }
// ];

function App() {
  
  const [products, setProducts] = useState([]);
  
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        const formattedData = data.map(item => ({
          id: item.id.toString(),
          name: item.title,
          price: item.price,
          category: item.category,
          imageUrl: item.image,
          description: item.description,
          isLiked: false
        }));
        setProducts(formattedData);
      })
      .catch(err => console.log(err));
  }, []);

  const handleShowModal = (product = null) => {
    // If it's an event object, set it to null
    if (product && product._reactName) product = null;
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setEditingProduct(null);
    setShowModal(false);
  };

  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === productData.id ? productData : p));
    } else {
      setProducts([...products, productData]);
    }
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleLikeToggle = (id) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        return { ...p, isLiked: !p.isLiked };
      }
      return p;
    }));
  };

  return (
    <Router>
      <div className="app-container min-vh-100" style={{ backgroundColor: '#f4f6f8' }}>
        <NavigationBar onAddClick={() => handleShowModal()} />
        
        <main className="pb-5">
          <Routes>
            <Route 
              path="/" 
              element={
                <ShopPage 
                  products={products} 
                  onLikeToggle={handleLikeToggle}
                  onEdit={handleShowModal}
                  onDelete={handleDeleteProduct}
                />
              } 
            />
            <Route 
              path="/liked" 
              element={
                <LikedItemsPage 
                  products={products} 
                  onLikeToggle={handleLikeToggle}
                  onEdit={handleShowModal}
                  onDelete={handleDeleteProduct}
                />
              } 
            />
          </Routes>
        </main>

        <ProductForm 
          show={showModal} 
          handleClose={handleCloseModal} 
          onSave={handleSaveProduct}
          editingProduct={editingProduct}
        />
      </div>
    </Router>
  );
}

export default App;
