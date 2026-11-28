// Hash router for NusaStat v3.
import { overview, economy, people, provincesView, compare } from './views.js';
const routes = { '/': overview, '/economy': economy, '/people': people, '/provinces': provincesView, '/compare': compare };
function render() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const view = routes[path] || overview;
  const app = document.getElementById('app'); app.replaceChildren(view());
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + path));
  window.scrollTo(0, 0);
}
addEventListener('hashchange', render); render();
