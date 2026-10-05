import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
export { portfolio } from './data/portfolio';
export function render(path: string) { return renderToString(<StaticRouter location={path}><App/></StaticRouter>); }
