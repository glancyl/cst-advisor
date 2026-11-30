/* CST Training Privacy Policy page styles (injected because BoldGrid strips <style> from page content) */
(function () {
  var css = `
.cst-privacy{line-height:1.6;max-width:1100px}
.cst-privacy h1{margin:0 0 .4em;font-size:2.2em;line-height:1.2;color:#1d2a4d}
.cst-privacy h2{margin:2em 0 .6em;font-size:1.5em;color:#1d2a4d;padding-bottom:.3em;border-bottom:2px solid #e1e4ea}
.cst-privacy h3{margin:1.4em 0 .4em;font-size:1.15em;color:#1d2a4d}
.cst-privacy p{margin:0 0 1em}
.cst-privacy ul{margin:0 0 1em 1.4em;padding:0;list-style:disc}
.cst-privacy li{margin-bottom:.6em}
.cst-privacy .cst-rights li strong{display:block}
.cst-privacy .cst-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:1.2em 0 1.6em;border:1px solid #d5d8e0;border-radius:6px}
.cst-privacy table{width:100%;min-width:900px;border-collapse:collapse;font-size:.92em;margin:0}
.cst-privacy th,.cst-privacy td{border:1px solid #e1e4ea;padding:10px 12px;text-align:left;vertical-align:top}
.cst-privacy thead th{background:#1d2a4d;color:#fff;font-weight:600}
.cst-privacy tbody tr:nth-child(even){background:#f5f6f9}
.cst-privacy tbody th{font-weight:600}
`;
  var s = document.createElement('style');
  s.id = 'cst-privacy-styles';
  s.textContent = css;
  document.head.appendChild(s);
})();
