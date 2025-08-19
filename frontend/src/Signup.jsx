import React, { useState } from 'react';
// 1. Import your new API instance instead of axios
import API from './api'; 
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // 2. Use the API instance. You only need the endpoint path ('/register').
    // The base URL ('http://localhost:5001') is handled automatically.
    API.post('/register', { name, email, password })
      .then(result => {
        console.log(result);
        navigate('/login');
      })
      .catch(err => console.log(err));
  };

  // ... the rest of your JSX remains exactly the same
  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <div className='w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg'>
        <h2 className='text-3xl font-extrabold text-center text-gray-900'>
          Create a New Account
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Your form inputs */}
          <div>
            <label htmlFor='name' className='block text-sm font-medium text-gray-700'>
              Full Name
            </label>
            <input 
              id="name"
              type="text"
              name='name'
              required
              placeholder='Enter your Name'
              className='w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500'
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor='email' className='block text-sm font-medium text-gray-700'>
              Email Address
            </label>
            <input 
              id="email"
              type="email" 
              name='email'
              required
              placeholder='Enter your email' 
              className='w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500'
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className='block text-sm font-medium text-gray-700'>
              Password
            </label>
            <input 
              id="password"
              type="password"
              name='password'
              required
              placeholder='Create a password' 
              className='w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500'
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type='submit' 
            className='w-full px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
          >
            Register
          </button>
        </form>
        <p className="text-sm text-center text-gray-600">
          Already have an Account?{' '}
          <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;