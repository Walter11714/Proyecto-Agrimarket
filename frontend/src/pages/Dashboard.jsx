import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  if (!user) return <p>Acceso denegado. Inicia sesión.</p>;
  return (
    <div>
      <h2>Panel de Control - {user.name}</h2>
      <p>Bienvenido a tu panel de productor.</p>
    </div>
  );
};

export default Dashboard;