import { greet } from './src/greeting.js';
import { updateActiveLinks, getCurrentPath } from './src/navigation.js';

console.log(greet());

const navLinks = document.querySelectorAll('nav a');
const currentPath = getCurrentPath(window.location);
updateActiveLinks(navLinks, currentPath);
