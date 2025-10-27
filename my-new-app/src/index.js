import React from 'react';  
import ReactDOM from 'react-dom/client';  
import App from './components/App';  
import './App.css';  
import { BrowserRouter } from 'react-router';
  
const root = ReactDOM.createRoot(  
  document.getElementById('root')  
);  
root.render(  
  <BrowserRouter basename='/'>
  <React.StrictMode>  
    <App />  
  </React.StrictMode> 
  </BrowserRouter> 
);  

