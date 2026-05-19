import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const isMetaMaskConnectError = (message) => {
  if (!message) return false;
  return /failed to connect to metamask/i.test(String(message));
};

window.addEventListener('unhandledrejection', (event) => {
  const reason = event?.reason;
  const message = reason?.message || reason?.toString?.() || '';
  if (isMetaMaskConnectError(message)) {
    event.preventDefault();
  }
});

window.addEventListener('error', (event) => {
  const message = event?.message || event?.error?.message || '';
  if (isMetaMaskConnectError(message)) {
    event.preventDefault();
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
