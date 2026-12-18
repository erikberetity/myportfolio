// Entry for the original portfolio (PORTFOLIO_MODE=original).
// Everything this mode needs — global CSS, cursor, components — is imported from here,
// so none of it is bundled when another mode is active.
import './original.css';
import App from './App';
import { installCustomCursor } from './customCursor';

installCustomCursor();

export default App;
