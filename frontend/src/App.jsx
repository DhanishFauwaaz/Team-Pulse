import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LucideShield, LucideUser, LucideLogIn } from 'lucide-react';

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('Logging in...');
    setLoggedInUser(null);

    // The backend uses a single 'identifier' field for either email or username
    const identifier = email;

    const backendUrl = 'http://127.0.0.1:5001/login';

    try {
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ identifier, password }),
      });

      if (!response.ok) {
        // Parse the error message from the backend response
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed. Please check your credentials.');
      }

      const data = await response.json();

      // Print the user's name to the console
      const userName = data.name;
      console.log(`Welcome, ${userName}!`);
      
      // Update state to display a welcome message on the page
      setLoggedInUser(userName);
      setMessage(data.message);

    } catch (error) {
      console.error('Login error:', error);
      setMessage(error.message);
    }
  };

  const renderLogin = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-xl shadow-md dark:bg-gray-800">
        <div className="flex justify-center text-gray-800 dark:text-gray-100">
          <LucideLogIn size={48} />
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">Sign In</h2>
        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Log In
          </button>
        </form>
        {message && (
          <p className="mt-4 text-center text-sm font-medium text-red-500 dark:text-red-400">{message}</p>
        )}
      </div>
    </div>
  );
  
  const renderDashboard = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-md dark:bg-gray-800">
        <div className="flex justify-center text-gray-800 dark:text-gray-100">
          <LucideUser size={48} />
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          Welcome, {loggedInUser}!
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400">
          You have successfully logged in.
        </p>
      </div>
    </div>
  );

  return loggedInUser ? renderDashboard() : renderLogin();
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
