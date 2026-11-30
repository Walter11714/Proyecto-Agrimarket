import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <h1>🌱 AgriMarket</h1>
      {user ? (
        <div className="user-info">
          <span>Hola, <strong>{user.name}</strong></span>
          <button className="btn-logout" onClick={logout}>Salir</button>
        </div>
      ) : (
        <span className="user-info">Bienvenido a la plataforma</span>
      )}
    </header>
  );
};

export default Header;