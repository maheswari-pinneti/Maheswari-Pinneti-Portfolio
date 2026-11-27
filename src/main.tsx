import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles.css';

// Mount to either standard #root or WordPress container #maheswari-3d-root
const mountTarget = 
  document.getElementById('maheswari-3d-root') || 
  document.getElementById('root');

if (mountTarget) {
  ReactDOM.createRoot(mountTarget).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.warn("Target mount container (#root or #maheswari-3d-root) not found in DOM.");
}
