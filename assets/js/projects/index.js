import { initGallery } from '../ui/project-gallery.js';
import { initLogicLab } from './logic-gates.js';
import { initBugArena } from './bug-arena.js';
import { initRobotLab } from './robot-lab.js';

initGallery(document.querySelectorAll('[data-gallery]'));
initLogicLab(document.querySelector('[data-logic-lab]'));
initBugArena(document.querySelector('[data-bug-lab]'));
initRobotLab(document.querySelector('[data-robot-lab]'));
