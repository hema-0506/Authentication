import React from 'react';

const Success = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 text-center bg-white rounded-lg shadow-lg">
        
        {/* Checkmark SVG Icon */}
        <svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>

        <h1 className="text-3xl font-extrabold text-gray-900">
          Login Successful!
        </h1>
        
        <p className="text-lg text-gray-600">
          Welcome to the application. You are now logged in.
        </p>
        
        {/* Optional: Add a button to navigate to a dashboard or home page */}
        <a 
          href="/dashboard" // Change this to your main app page
          className="inline-block px-6 py-3 mt-4 font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700"
        >
          Go to Dashboard
        </a>
      </div>
    </div>
  );
};

export default Success;