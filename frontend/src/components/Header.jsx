import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  return (
    <header style={{ padding: '1rem', background: '#2e7d32', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
      <h1>AgriMarket</h1>
      {user ? (
        <div>
          <span>Hola, {user.name}</span>
          <button onClick={logout} style={{ marginLeft: '1rem' }}>Salir</button>
        </div>
      ) : (
        <span>Bienvenido</span>
      )}
    </header>
  );
};

export default Header;