import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import LoginForm from '../components/LoginForm.jsx';
import { Navigate } from 'react-router-dom';
import { Truck } from 'lucide-react';

const LoginPage = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-full">
              <Truck className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Logistics Portal
          </h2>
          <p className="text-gray-600">
            Sign in to access your driver dashboard
          </p>
        </div>
        <LoginForm />
        <div className="text-center text-sm text-gray-500">
          <p className="mb-2">Demo Credentials:</p>
          <p>Driver: john.driver / password123</p>
          <p>Driver: mary.driver / password123</p>
          <p>Admin: admin / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;