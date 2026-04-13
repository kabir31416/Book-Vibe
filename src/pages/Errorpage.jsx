import React from 'react';
import { useNavigate } from 'react-router';


const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        {/* Decorative Element */}
        <p className="text-6xl font-bold text-indigo-600">404</p>
        
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Page not found
        </h1>
        
        <p className="mt-6 text-base leading-7 text-gray-600">
          Sorry, we couldn’t find the page you’re looking for. 
          It might have been moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button
            onClick={() => navigate('/')}
            className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
          >
            Go back home
          </button>
          
          <button 
            onClick={() => navigate(-1)}
            className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
          >
            Previous page <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        {/* Optional: Helpful Links */}
        <div className="mt-16 border-t border-gray-200 pt-10">
          <p className="text-sm text-gray-500">Need help? <a href="/contact" className="font-medium text-indigo-600 hover:text-indigo-500">Contact support</a></p>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;