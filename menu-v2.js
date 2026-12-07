const familyButtons = [...document.querySelectorAll('.family-button')];
const menuHeader = document.querySelector('.menu-bar');
const menuSearch = document.getElementById('menuSearch');
const menuResults = document.getElementById('menu-status');
const decisionDialog = document.getElementById('decisionModal');
let decisionTimer;
function startMenuMotion(target, focusOn) {
  focusOn?.focus({preventScroll:true});
  target.scrollIntoView({block:'start', behavior:'auto'});
}
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--bar', menuHeader.offsetHeight + 'px');
}).observe(menuHeader);
function showFamily(selected) {
  familyButtons.forEach(btn => {
    const active = btn === selected;
    btn.setAttribute('aria-expanded', String(active));
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !active;
  });
}
familyButtons.forEach(button => button.addEventListener('click', () => {
  showFamily(button.getAttribute('aria-expanded') === 'true' ? null : button);
}));
document.querySelectorAll('.family-links a').forEach(a => a.addEventListener('click', e => {
  const section = document.querySelector(a.getAttribute('href'));
  if (!section) return;
  e.preventDefault();
  if (section.getClientRects().length === 0) resetFilters();
  if (location.hash !== a.hash) history.pushState(null,'',a.hash);
  startMenuMotion(section,section.querySelector('h2'));
}));
document.getElementById('jump-categories').addEventListener('click', () => {
  resetFilters();
  startMenuMotion(document.getElementById('menu-categories'), document.getElementById('category-title'));
});
menuSearch.addEventListener('input', () => {
  filterMenu();
  if (currentSearchQuery) startMenuMotion(document.getElementById('results-start'));
});
document.querySelector('.menu-search').addEventListener('submit', e => {
  e.preventDefault();
  filterMenu();
  menuSearch.blur();
  startMenuMotion(document.getElementById('results-start'));
});
const originalApplyFilters = applyFilters;
applyFilters = function () {
  originalApplyFilters();
  const active = Boolean(currentSearchQuery || currentTagFilter);
  const count = document.querySelectorAll('.menu-item:not(.hidden)').length;
  menuResults.textContent = active ? (count === 1 ? '1 voce trovata' : count + ' voci trovate') : '';
  document.querySelectorAll('.filter-btn').forEach(btn => btn.setAttribute('aria-pressed',String(btn.classList.contains('active'))));
  document.querySelector('.reset-btn').hidden = !active;
};
applyFilters();
decisionDialog.addEventListener('cancel',e => {e.preventDefault(); closeDecisionMaker();});
