import { useState, useEffect } from 'react';
import SideBar from './widgets/SideBar/SideBar';
import NavBar from './widgets/NavBar/NavBar';
import MenuList from './widgets/MenuList/MenuList';
import DescrList from './widgets/DescrList/DescrList';
import ShoppingList from './widgets/ShoppingList/ShoppingList';
import OrderPage from './widgets/OrderPage/OrderPage';


const App = () => {
  const [navType, setNavType] = useState('menu');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cartItems');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    } catch {''}
  }, [cartItems]);

  const handleOrderComplete = () => {
    setCartItems([]);
    setNavType('menu');
  };

  return (
    <>
      <SideBar
        NavChange={setNavType}
        cartCount={cartItems.length}
      />
      {navType !== 'order' && (
        <NavBar
          type={navType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          products={products}
          selectedProduct={selectedProduct}
          NavChange={setNavType}
          onAddToCart={addToCart}
        />
      )}
      {navType === 'menu' && (
        <MenuList
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          NavChange={setNavType}
          products={products}
          onSelectProduct={setSelectedProduct}
          onAddToCart={addToCart}
        />
      )}
      {navType === 'descr' && (
        <DescrList 
          selectedProduct={selectedProduct}
          onAddToCart={addToCart}
          NavChange={setNavType}
        />
      )}

      {navType === 'shopping' && (
        <ShoppingList
          products={products} 
          cartItems={cartItems}
          onRemoveItem={(id) =>
            setCartItems((prev) => prev.filter((i) => i.id !== id))
          }
          onUpdateQty={(id, newQty) =>
            setCartItems((prev) =>
              prev
                .map((i) => (i.id === id ? { ...i, qty: newQty } : i))
                .filter((i) => i.qty > 0)
            )
          }
          onOrder={() => setNavType('order')}
        />
      )}

      {navType === 'order' && (
        <OrderPage onToMenu={handleOrderComplete} />
      )}
    </>
  );
}

export default App;