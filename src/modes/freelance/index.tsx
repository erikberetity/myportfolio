// Entry for the freelance site (PORTFOLIO_MODE=freelance).
// Fonts, global CSS and components are imported only from here, so none of it ships in original mode.

// Self-hosted fonts (SIL Open Font License). Each file covers Latin + Cyrillic via unicode-range;
// the browser only downloads the subsets a page actually uses.
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';

import './freelance.css';
import App from './App';

export default App;
