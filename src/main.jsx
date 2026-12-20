import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

import { LazyMotion, domMax } from 'framer-motion';

const rootElement = document.getElementById('root');

const app = (
  <StrictMode>
    <BrowserRouter>
      <LazyMotion features={domMax}>
        <App />
      </LazyMotion>
    </BrowserRouter>
  </StrictMode>
);

createRoot(rootElement).render(app);
