
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './AuthContext.jsx';
import { ReservationsProvider } from './ReservationsContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ReservationsProvider>
        <App />
      </ReservationsProvider>
    </AuthProvider>
  </StrictMode>,
);
