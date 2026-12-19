import React from 'react';import{createRoot}from'react-dom/client';import App from './App';import './styles.css';import './coast.css';
if(!location.hash)history.replaceState(null,'',location.pathname+location.search+'#/?day=1');
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
