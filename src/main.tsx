import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/global.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>;
const renderedPath = document.querySelector<HTMLMetaElement>('meta[name="rendered-path"]')?.content;
const pathname = window.location.pathname.replace(/\/$/, '') || '/';
if (renderedPath === pathname && root.children.length > 0) ReactDOM.hydrateRoot(root, app);
else { root.replaceChildren(); ReactDOM.createRoot(root).render(app); }
