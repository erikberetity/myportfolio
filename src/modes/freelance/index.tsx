// Entry for the freelance site (PORTFOLIO_MODE=freelance).
// Fonts, global CSS and components are imported only from here, so none of it ships in original mode.

// Self-hosted fonts (SIL Open Font License). unicode-range means only the subsets a page
// actually uses are downloaded (Cyrillic only loads for Б. / ЕРИК БЕРЕТИЋ).
import '@fontsource-variable/geologica/shrp.css'; // display + text, weight & sharpness axes
import '@fontsource/instrument-serif/400.css'; // rare editorial accents
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/geist-mono/400.css'; // small utility details

import './freelance.css';
import App from './App';

export default App;
