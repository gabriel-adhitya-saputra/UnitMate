// Theme support (light/dark)
(function(){
  const KEY = 'theme';
  const btn = () => document.querySelector('#themeToggle');
  function apply(theme){
    document.body.setAttribute('data-theme', theme);
    const b = btn();
    if (b) b.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '🌙';
  }
  function load(){ apply(localStorage.getItem(KEY) || 'light'); }
  function toggle(){
    const cur = document.body.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY, next);
    apply(next);
  }
  document.addEventListener('DOMContentLoaded', () => {
    load();
    const t = btn();
    if (t) t.addEventListener('click', toggle);
  });
})();