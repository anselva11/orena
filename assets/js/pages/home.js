import { initSiteChrome } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { initSpaceHero } from '../space-hero.js';
import { initMissionPreview } from '../mission-control.js';

document.addEventListener('DOMContentLoaded', () => {
  initSiteChrome();
  initSpaceHero();
  initMissionPreview();
  initMotionSystem();
});
