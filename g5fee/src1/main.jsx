import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// import { App_usememo } from './App_usememo';
import { App } from './App';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App_usememo/> */}
    <App/>
    
   
  </StrictMode>,
);