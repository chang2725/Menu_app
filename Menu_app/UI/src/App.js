import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './templets/menu';
import Order from './templets/orderdish'
import Admin from './templets/admin'
import Login from './templets/login'
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orderlist" element={<Order />} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/login" element={<Login/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
