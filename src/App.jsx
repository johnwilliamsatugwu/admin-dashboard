import { Router, Route, Routes } from 'react-router-dom';
import DashBoard from './pages/DashBoard'
import OrdersPage from './pages/OrdersPage';
import SettingsPage from './pages/SettingsPage';
import ProductPage from './pages/ProductPage';



function App() {

  return (
    
    <Routes>
      <Route path="/" element={<DashBoard />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/products" element={<ProductPage />} />
    </Routes>
    
  );
};

export default App;
