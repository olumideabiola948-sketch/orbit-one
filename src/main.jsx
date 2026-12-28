import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/global.css';

gsap.registerPlugin(ScrollTrigger);

// /remote is the phone controller; it loads without the 3D scene or the marketing page
const App = lazy(() => import('./App.jsx'));
const RemoteController = lazy(() => import('./remote/RemoteController.jsx'));
const isRemote = window.location.pathname.startsWith('/remote');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={null}>{isRemote ? <RemoteController /> : <App />}</Suspense>
  </React.StrictMode>
);
