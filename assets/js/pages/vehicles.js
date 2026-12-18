import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { initVehicleCarousel } from '../vehicle-showcase.js';
import { ROCKETS_SLIDES, SATELLITES_SLIDES, ENGINES_SLIDES } from '../data.js';

document.addEventListener('DOMContentLoaded', () => {
  initSiteChrome();

  if (document.getElementById('rockets-carousel')) {
    initVehicleCarousel('rockets-carousel', ROCKETS_SLIDES);
  }
  if (document.getElementById('satellites-carousel')) {
    initVehicleCarousel('satellites-carousel', SATELLITES_SLIDES);
  }
  if (document.getElementById('engines-carousel')) {
    initVehicleCarousel('engines-carousel', ENGINES_SLIDES);
  }

  initIcons();
  initMotionSystem();
});
