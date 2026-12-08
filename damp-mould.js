/* Loads the Level 2 Damp, Mould and Condensation page styles (BoldGrid strips <style> tags) */
(function () {
  var href = 'https://glancyl.github.io/cst-advisor/damp-mould/damp-mould.css?v=1';
  if (document.querySelector('link[href="' + href + '"]')) return;
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = href;
  document.head.appendChild(l);
})();
