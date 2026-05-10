import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // This connects the Tailwind styles and fonts

// Mount the React application to the 'root' div in your index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);