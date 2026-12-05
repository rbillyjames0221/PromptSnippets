import React from 'react';import{createRoot}from'react-dom/client';import App from './App.jsx';import './style.css';import {native} from './storage.js';
createRoot(document.getElementById('root')).render(<App/>);
if(import.meta.env.PROD&&!native&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));