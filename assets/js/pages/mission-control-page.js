import { initSiteChrome } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { initMissionControlPage } from '../mission-control.js';

document.addEventListener('DOMContentLoaded', () => {
  initSiteChrome();
  initMissionControlPage();
  initMotionSystem();
});
