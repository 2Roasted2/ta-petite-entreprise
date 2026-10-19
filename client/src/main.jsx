import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Easter egg pour ceux qui ouvrent la console
console.log(
  '%cabibas%c\nTu fouilles la console ? Respect.\nIndice : ↑ ↑ ↓ ↓ ← → ← → B A',
  'font: 600 32px Oswald, sans-serif; text-transform: uppercase;',
  'font: 14px Inter, sans-serif;'
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
