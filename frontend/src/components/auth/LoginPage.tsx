import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { LoginForm } from './LoginForm';

export const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-primary text-white">
      
      <div className="bg-dark-primary border-b border-gray-800">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors">
              <div className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-blue-500" />
                <span className="text-lg font-bold text-white">PDF Annotator</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">
              Welcome Back
            </h1>
            {/* <p className="mt-2 text-sm text-gray-400">
              Sign in to access your PDF library and annotations
            </p> */}
          </div>
          
          <LoginForm />
        </div>
      </div>
    </div>
  );
};
