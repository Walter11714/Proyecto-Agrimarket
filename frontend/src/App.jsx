import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Header from './components/Header';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <nav style={{ padding: '1rem', background: '#f0f0f0' }}>
          <Link to="/" style={{ margin: '0 10px' }}>Inicio</Link>
          <Link to="/products" style={{ margin: '0 10px' }}>Productos</Link>
          <Link to="/login" style={{ margin: '0 10px' }}>Login</Link>
          <Link to="/dashboard" style={{ margin: '0 10px' }}>Dashboard</Link>
        </nav>
        <main style={{ padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;