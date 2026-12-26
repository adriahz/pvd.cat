import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { getPage } from './pages';
import './index.css';

const root = document.getElementById('root')!;
const page = getPage(location.pathname);
const app = <App page={page} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
