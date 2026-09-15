import {renderToString} from 'react-dom/server';
import App from '../site-app';
export function render(){return renderToString(<App/>);}
