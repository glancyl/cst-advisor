/* Level 2 Damp, Mould and Condensation page styles, injected at runtime (BoldGrid strips <style> tags) */
(function () {
  if (document.getElementById('dm-page-css')) return;
  var css = `
@import url('https://fonts.googleapis.com/css2?family=Alata&family=Asap:wght@400;600;700&display=swap');


.dm-page{margin-top:0!important;padding-top:0!important}
.dm-page>p:empty,.dm-page section>p:empty{display:none}
.dm-page{--navy:#1C2560;--orange:#FF8A00;--surface:#F4F6FA;--border:#DDE3F0;--body:#3D4665;--muted:#6B7394;font-family:'Asap',sans-serif;color:var(--body);line-height:1.55;letter-spacing:.025em}
.dm-page *{box-sizing:border-box}
.dm-page h1,.dm-page h2{font-family:'Alata',sans-serif;color:var(--navy);line-height:1.15;letter-spacing:.025em;margin:0 0 .5em}
.dm-page h3{font-family:'Asap',sans-serif;font-weight:700;color:var(--navy);margin:0 0 .4em}
.dm-page p{margin:0 0 1em}
.dm-wrap{max-width:1140px;margin:0 auto;padding:0 20px}
.dm-sec{padding:56px 0}
.dm-sec.alt{background:var(--surface)}
.dm-sec.navy{background:var(--navy);color:#fff}
.dm-sec.navy h2,.dm-sec.navy h3{color:#fff}
.dm-eyebrow{display:inline-block;font-weight:700;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;color:var(--orange);margin-bottom:10px}
.dm-lead{font-size:1.1rem;max-width:760px}

/* hero */
.dm-hero{background:var(--navy);color:#fff;padding:60px 0 50px}
.dm-hero h1{color:#fff;font-size:clamp(1.8rem,3.6vw,2.6rem)}
.dm-hero-grid{display:grid;grid-template-columns:1.6fr 1fr;gap:40px;align-items:start}
.dm-chips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 24px;padding:0;list-style:none}
.dm-chips li{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:6px 14px;font-size:.9rem}
.dm-price-card{background:#fff;color:var(--body);border-radius:12px;padding:26px;border-top:5px solid var(--orange)}
.dm-price{font-family:'Alata',sans-serif;font-size:2.4rem;color:var(--navy);line-height:1}
.dm-price small{font-family:'Asap',sans-serif;font-size:1rem;color:var(--muted)}
.dm-price-card ul{padding-left:18px;margin:14px 0 18px}
.dm-price-card li{margin-bottom:6px}

/* buttons */
.dm-btn{display:inline-block;padding:13px 24px;border-radius:6px;font-weight:700;text-decoration:none!important;text-align:center;transition:.2s}
.dm-btn-primary{background:var(--orange);color:#fff!important}
.dm-btn-primary:hover{background:#e67a00}
.dm-btn-ghost{border:2px solid #fff;color:#fff!important}
.dm-btn-ghost:hover{background:#fff;color:var(--navy)!important}
.dm-btn-navy{background:var(--navy);color:#fff!important}
.dm-btn-block{display:block;width:100%;margin-top:8px}
.dm-btn-row{display:flex;flex-wrap:wrap;gap:12px}

/* awaab clock */
.dm-clock{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:28px 0}
.dm-clock div{background:#fff;border:1px solid var(--border);border-radius:10px;padding:20px;text-align:center;position:relative}
.dm-clock strong{display:block;font-family:'Alata',sans-serif;font-size:2.4rem;color:var(--navy);line-height:1}
.dm-clock span{display:block;font-weight:700;color:var(--orange);font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;margin:6px 0}
.dm-call{border-radius:8px;padding:16px 20px;margin:18px 0;border:1px solid}
.dm-call.key{background:#FFF7EC;border-color:#FFC77F}
.dm-call.warn{background:#FDF1F0;border-color:#E9B4AE}
.dm-call b.lbl{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.dm-call.key b.lbl{color:var(--orange)}
.dm-call.warn b.lbl{color:#C0392B}
.dm-small{font-size:.85rem;color:var(--muted)}

/* grids & cards */
.dm-grid{display:grid;gap:18px}
.dm-g2{grid-template-columns:repeat(2,1fr)}
.dm-g3{grid-template-columns:repeat(3,1fr)}
.dm-card{background:#fff;border:1px solid var(--border);border-radius:10px;padding:22px}
.dm-sec.alt .dm-card{background:#fff}
.dm-card .num{display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--navy);color:#fff;align-items:center;justify-content:center;font-weight:700;margin-bottom:10px}
.dm-tags{display:flex;flex-wrap:wrap;gap:10px;padding:0;margin:20px 0 0;list-style:none}
.dm-tags li{background:#fff;border:1px solid var(--border);border-left:4px solid var(--orange);border-radius:6px;padding:10px 16px;font-weight:600;color:var(--navy)}

/* timeline */
.dm-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:26px}
.dm-step{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:18px}
.dm-step .wk{display:inline-block;background:var(--orange);color:#fff;font-weight:700;font-size:.78rem;border-radius:4px;padding:3px 8px;margin-bottom:10px;text-transform:uppercase;letter-spacing:.06em}
.dm-step ul{padding-left:16px;margin:0;font-size:.92rem}

/* facts table */
.dm-facts{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--border);border-radius:10px;overflow:hidden}
.dm-facts th,.dm-facts td{padding:12px 16px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
.dm-facts th{width:38%;color:var(--navy);background:var(--surface)}

/* plans */
.dm-plan{text-align:center}
.dm-plan .tag{font-weight:700;color:var(--orange);font-size:.8rem;text-transform:uppercase;letter-spacing:.08em}

/* faq */
.dm-faq details{background:#fff;border:1px solid var(--border);border-radius:8px;margin-bottom:10px}
.dm-faq summary{cursor:pointer;padding:16px 20px;font-weight:700;color:var(--navy);list-style:none;position:relative;padding-right:46px}
.dm-faq summary::-webkit-details-marker{display:none}
.dm-faq summary::after{content:'+';position:absolute;right:20px;top:12px;font-size:1.4rem;color:var(--orange)}
.dm-faq details[open] summary::after{content:'\\2212'}
.dm-faq details>div{padding:0 20px 16px}

@media(max-width:900px){
 .dm-hero-grid,.dm-g2,.dm-g3{grid-template-columns:1fr}
 .dm-clock{grid-template-columns:repeat(2,1fr)}
 .dm-steps{grid-template-columns:1fr}
}
`;
  var s = document.createElement('style');
  s.id = 'dm-page-css';
  s.textContent = css;
  document.head.appendChild(s);

  /* Remove empty paragraphs and line breaks WordPress adds around the page, which leave a white gap */
  function tidy() {
    var page = document.querySelector('.dm-page');
    if (!page) return;
    var parent = page.parentNode;
    Array.prototype.slice.call(parent.children).forEach(function (el) {
      if (el === page) return;
      if ((el.tagName === 'P' || el.tagName === 'BR') && !el.textContent.trim() && !el.querySelector('img,iframe')) el.remove();
    });
    page.querySelectorAll('p').forEach(function (el) {
      if (!el.textContent.trim() && !el.children.length) el.remove();
    });
    page.querySelectorAll('br').forEach(function (el) {
      var prev = el.previousSibling;
      if (!prev || (prev.nodeType === 1 && /^(SECTION|DIV|UL|TABLE|DETAILS|H2|H3)$/.test(prev.tagName))) el.remove();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tidy); else tidy();
})();
