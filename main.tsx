import {hydrateRoot} from 'react-dom/client';
import App from './site-app';
import './app/globals.css';
hydrateRoot(document.getElementById('root')!,<App/>);
