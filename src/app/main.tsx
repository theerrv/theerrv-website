/**
 * Entry point.
 *
 * Purpose:
 *   Boots React and mounts <App> into the #root element from index.html.
 *
 * Responsibilities:
 *   - Import the global stylesheet ONCE (Tailwind layers + base styles).
 *   - Render inside <StrictMode> to surface potential problems in development.
 *
 * Developer notes:
 *   - The non-null assertion on getElementById is safe: #root is guaranteed by
 *     index.html. If it's ever missing, failing loudly here is the right call.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import '@/styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
