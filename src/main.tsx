import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {EmojiPopLayer} from './components/EmojiPopLayer.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <EmojiPopLayer />
  </>,
);
