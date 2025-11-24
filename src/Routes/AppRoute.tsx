import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../Pages/HomePage';
import Claims from '../Pages/Claims';
import ClaimDetailPage from '../Pages/ClaimDetailPage';
import LoginPage from '../Pages/LoginPage';
import ProtectedRoute from './ProtectedRoute';

const AppRoute = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/claims"
        element={
          <ProtectedRoute>
            <Claims />
          </ProtectedRoute>
        }
      />
      <Route
        path="/claims/:id"
        element={
          <ProtectedRoute>
            <ClaimDetailPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
};

export default AppRoute;