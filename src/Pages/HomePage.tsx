import React from 'react';
import { Navigate } from 'react-router-dom';

export default function HomePage() {
  // Redirect to claims overview — protected route will forward to login if needed
  return <Navigate to="/claims" replace />;
}