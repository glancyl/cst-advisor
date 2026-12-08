/* CST Training · Level 2 Damp, Mould and Condensation page · v4
   Styles are injected here because BoldGrid strips <style> tags. */
(function () {
  if (document.getElementById('dm-page-css')) return;
  var css = `
/* CST Training · Level 2 Damp, Mould and Condensation award page · v4 · 8 Dec 2026
   Palette from the live hubs: blue #4c6bd8, navy #1d2560, orange #ff8c04, light #f4f5f9, pale #e9ebf5.
   Every rule is scoped to .dm, so the BoldGrid theme is untouched. */
@import url("https://fonts.googleapis.com/css2?family=Alata&family=Asap:wght@400;600;700&display=swap");
.dm{--navy:#1d2560;--blue:#4c6bd8;--orange:#ff8c04;--light:#f4f5f9;--pale:#e9ebf5;--line:#dcdfea;--body:#3D4665;--muted:#6B7394;--r:14px;font-family:"Asap",Arial,sans-serif!important;color:var(--body);font-size:16px;line-height:1.55;margin:0!important;padding:0!important}
.dm *,.dm *::before,.dm *::after{box-sizing:border-box}
.dm h1,.dm h2,.dm h3,.dm h4{font-family:"Asap",Arial,sans-serif!important;font-weight:700!important;color:var(--navy);margin:0;letter-spacing:0}
.dm h1{font-size:clamp(1.9rem,3.6vw,2.6rem)!important;line-height:1.15!important}
.dm h2{font-size:clamp(1.7rem,3.4vw,2.4rem)!important;line-height:1.2!important;margin-bottom:12px!important}
.dm h3{font-size:1.15rem!important;line-height:1.3!important;margin:0 0 8px!important}
.dm p{margin:0 0 .8em}
.dm a{color:inherit}
.dm p:empty,.dm br{display:none}
.dm :focus-visible{outline:3px solid var(--orange);outline-offset:2px}

/* full width bands: JS sets exact offsets, CSS calc is the fallback */
.dm-band{position:relative;width:100vw;margin-left:calc(50% - 50vw);padding:60px 0}
.dm-wrap{max-width:1240px;margin:0 auto;padding:0 28px}
.dm-head{text-align:center;max-width:860px;margin:0 auto 34px}
.dm-head p{font-size:1.08rem;margin:0}
.dm-eyebrow{display:inline-block!important;font-weight:700;font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:var(--orange);margin-bottom:10px}
.dm-white{background:#fff}.dm-light{background:var(--light)}.dm-pale{background:var(--pale)}
.dm-navy{background:var(--navy);color:#fff}.dm-blue{background:var(--blue);color:#fff}.dm-orange{background:var(--orange);color:#fff}
.dm-navy h2,.dm-navy h3,.dm-blue h2,.dm-blue h3,.dm-orange h2,.dm-orange h3{color:#fff}
.dm-blue .dm-eyebrow,.dm-orange .dm-eyebrow{color:#fff;opacity:.9}

/* buttons */
.dm-btn{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:999px;font-weight:700;font-size:1rem;text-decoration:none!important;border:2px solid transparent;transition:background .15s,color .15s;line-height:1.2;cursor:pointer}
.dm-btn.or{background:var(--orange);border-color:var(--orange);color:#fff!important}.dm-btn.or:hover{background:#e67d00;border-color:#e67d00}
.dm-btn.navy{background:var(--navy);border-color:var(--navy);color:#fff!important}.dm-btn.navy:hover{background:#151c4d}
.dm-btn.gh{background:transparent;border-color:#fff;color:#fff!important}.dm-btn.gh:hover{background:rgba(255,255,255,.14)}
.dm-btn.wh{background:#fff;border-color:#fff;color:var(--navy)!important}.dm-btn.wh:hover{background:var(--pale)}
.dm-ctas{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:30px}
.dm-ctas.left{justify-content:flex-start}

/* hero */
.dm-hero{background:var(--blue);color:#fff;padding:54px 0 70px;border-bottom-right-radius:60px;z-index:2;margin-bottom:-60px}
.dm-herogrid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:48px;align-items:stretch}
.dm-hero h1{color:#fff!important}
.dm-hero .lede{font-size:1.12rem;margin:16px 0 0}
.dm-ticks{list-style:none!important;margin:20px 0 0!important;padding:0!important;display:grid;grid-template-columns:1fr 1fr;gap:10px 20px}
.dm-ticks li{display:flex;gap:10px;align-items:flex-start;font-weight:700;margin:0!important;list-style:none!important}
.dm-ticks li::before{content:"";flex:0 0 22px;height:22px;margin-top:1px;border-radius:50%;background:var(--orange) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/22px no-repeat}
.dm-trust{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.dm-trust span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:6px 14px;font-size:.88rem;font-weight:600}
.dm-pricecard{display:flex;flex-direction:column;background:#fff;color:var(--body);border-radius:var(--r);border-bottom-right-radius:40px;border-top:6px solid var(--orange);padding:28px 28px 30px;box-shadow:0 18px 40px rgba(20,27,71,.28)}
.dm-pricecard .from{font-size:.85rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.dm-price{font-family:"Alata","Asap",sans-serif;font-size:3rem;color:var(--navy);line-height:1;margin:6px 0 4px}
.dm-price small{font-family:"Asap",sans-serif;font-size:1.05rem;color:var(--muted)}
.dm-pricecard .save{display:inline-block;background:#fff6ea;color:#b35f00;border:1px solid #ffc77f;border-radius:6px;font-weight:700;font-size:.85rem;padding:4px 10px;margin:6px 0 14px;align-self:flex-start}
.dm-pricecard ul{list-style:none!important;padding:0!important;margin:0 0 18px!important;display:grid;gap:8px}
.dm-pricecard li{display:flex;gap:10px;margin:0!important;font-weight:600;color:var(--navy)}
.dm-pricecard li::before{content:"";flex:0 0 18px;height:18px;margin-top:2px;border-radius:50%;background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat}
.dm-pricecard .btns{margin-top:auto;display:grid;gap:10px}
.dm-pricecard .btns .dm-btn{width:100%}

/* Awaab's Law clock */
.dm-law{padding-top:120px}
.dm-clock{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:6px 0 26px;position:relative}
.dm-clock .t{background:#fff;color:var(--body);border-radius:var(--r);padding:24px 18px 22px;text-align:center;border-bottom:5px solid var(--orange)}
.dm-clock .n{display:block!important;font-family:"Alata","Asap",sans-serif;font-size:3rem;line-height:1;color:var(--navy)}
.dm-clock .u{display:block!important;font-weight:700;font-size:.78rem;text-transform:uppercase;letter-spacing:.1em;color:var(--blue);margin:8px 0 6px}
.dm-clock .d{display:block!important;font-weight:600;color:var(--navy)}
.dm-two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.dm-glass{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:var(--r);padding:24px}
.dm-glass p{margin:0;color:#e3e7f6}
.dm-emerg{display:flex;gap:16px;align-items:center;background:#fdf1f0;border:1px solid #e9b4ae;border-left:6px solid #c0392b;border-radius:10px;padding:16px 20px;margin:0 0 18px;color:#3a3f55}
.dm-emerg b{color:#c0392b}
.dm-emerg .h{flex:0 0 auto;font-family:"Alata","Asap",sans-serif;font-size:1.8rem;color:#c0392b;line-height:1}
.dm-phase{display:flex;gap:14px;align-items:flex-start;background:var(--orange);color:#fff;border-radius:10px;padding:16px 20px;margin-top:18px;font-weight:600}
.dm-phase b{white-space:nowrap}
.dm-note{font-size:.82rem;color:#c9cde0;margin:14px 0 0;text-align:center}

/* icon cards */
.dm-grid{display:grid;gap:20px}
.dm-g3{grid-template-columns:repeat(3,1fr)}.dm-g4{grid-template-columns:repeat(4,1fr)}.dm-g2{grid-template-columns:repeat(2,1fr)}
.dm-card{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:26px;transition:transform .15s,box-shadow .15s}
.dm-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(29,37,96,.1)}
.dm-card p{margin:0}
.dm-ic{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:14px;background:var(--pale);color:var(--blue);margin-bottom:14px}
.dm-ic svg{width:28px;height:28px}
.dm-card.accent{border-top:5px solid var(--orange)}

/* who it's for */
.dm-roles{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.dm-role{display:flex;align-items:center;gap:14px;background:#fff;border-radius:12px;padding:16px 18px;border-left:5px solid var(--orange);font-weight:700;color:var(--navy);box-shadow:0 4px 14px rgba(29,37,96,.06)}
.dm-role .dm-ic{width:42px;height:42px;margin:0;border-radius:10px;flex:0 0 42px}
.dm-role .dm-ic svg{width:22px;height:22px}
.dm-callout{max-width:900px;margin:26px auto 0;background:#fff6ea;border:1px solid #ffc77f;border-radius:10px;padding:16px 20px;text-align:center;color:#3a3f55}

/* learning outcomes */
.dm-los{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.dm-lo{display:flex;gap:18px;background:#fff;border-radius:var(--r);padding:22px 24px;border:1px solid var(--line)}
.dm-lo .num{flex:0 0 48px;height:48px;border-radius:50%;background:var(--navy);color:#fff;display:flex!important;align-items:center;justify-content:center;font-family:"Alata","Asap",sans-serif;font-size:1.3rem;box-shadow:0 0 0 5px var(--pale)}
.dm-lo p{margin:0}
.dm-lo.wide{grid-column:1/-1;background:var(--navy);border-color:var(--navy);color:#e3e7f6}
.dm-lo.wide h3{color:#fff}.dm-lo.wide .num{background:var(--orange);box-shadow:0 0 0 5px rgba(255,255,255,.15)}

/* route timeline */
.dm-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;position:relative}
.dm-steps::before{content:"";position:absolute;top:29px;left:10%;right:10%;height:3px;background:repeating-linear-gradient(to right,var(--orange) 0 10px,transparent 10px 18px)}
.dm-step{position:relative;text-align:center}
.dm-step .n{position:relative;z-index:1;display:inline-flex!important;align-items:center;justify-content:center;width:60px;height:60px;border-radius:50%;background:var(--orange);color:#fff;font-family:"Alata","Asap",sans-serif;font-size:1.05rem;box-shadow:0 0 0 6px var(--navy);margin-bottom:16px}
.dm-step .box{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:var(--r);padding:18px 16px;text-align:left;height:calc(100% - 76px)}
.dm-step ul{list-style:none!important;padding:0!important;margin:0!important;display:grid;gap:6px;font-size:.93rem;color:#e3e7f6}
.dm-step li{position:relative;padding-left:16px;margin:0!important}
.dm-step li::before{content:"";position:absolute;left:0;top:.6em;width:7px;height:7px;border-radius:50%;background:var(--orange)}

/* facts */
.dm-factgrid{display:grid;grid-template-columns:1.2fr 1fr;gap:30px;align-items:start}
.dm-facts{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.dm-fact{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.dm-fact .k{display:block!important;font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--blue)}
.dm-fact .v{display:block!important;font-weight:700;color:var(--navy);margin-top:3px}
.dm-fact.full{grid-column:1/-1}
.dm-privacy{background:var(--navy);color:#e3e7f6;border-radius:var(--r);border-bottom-right-radius:40px;padding:28px}
.dm-privacy h3{color:#fff}
.dm-privacy ul{list-style:none!important;padding:0!important;margin:12px 0 0!important;display:grid;gap:10px}
.dm-privacy li{display:flex;gap:10px;margin:0!important}
.dm-privacy li::before{content:"";flex:0 0 20px;height:20px;margin-top:2px;border-radius:50%;background:var(--orange) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/20px no-repeat}

/* payment plans */
.dm-plans{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.dm-plan{background:#fff;color:var(--body);border-radius:var(--r);padding:26px 22px;text-align:center;position:relative;display:flex;flex-direction:column}
.dm-plan .tag{display:inline-block!important;align-self:center;background:var(--pale);color:var(--blue);font-weight:700;font-size:.76rem;text-transform:uppercase;letter-spacing:.08em;border-radius:999px;padding:4px 12px;margin-bottom:12px}
.dm-plan h3{color:var(--navy)!important}
.dm-plan .amt{font-family:"Alata","Asap",sans-serif;font-size:1.7rem;color:var(--navy);margin:2px 0 8px;line-height:1.1}
.dm-plan p{margin:0;font-size:.95rem}
.dm-plan.best{box-shadow:0 0 0 4px var(--navy)}
.dm-plan.best .tag{background:var(--navy);color:#fff}
.dm-terms{text-align:center;font-size:.9rem;margin:20px 0 0;color:#fff}

/* stats */
.dm-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.dm-stat{text-align:center;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:var(--r);padding:26px 16px}
.dm-stat .n{display:block!important;font-family:"Alata","Asap",sans-serif;font-size:2.4rem;line-height:1;color:#fff}
.dm-stat .l{display:block!important;margin-top:8px;font-weight:600;color:#eef1ff}

/* coming soon */
.dm-soon{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:6px}
.dm-soon .dm-glass h3{color:#fff}
.dm-soon .lvl{display:inline-block!important;background:var(--orange);color:#fff;font-weight:700;font-size:.78rem;border-radius:6px;padding:3px 10px;margin-bottom:10px;text-transform:uppercase;letter-spacing:.06em}

/* faq */
.dm-faq{max-width:920px;margin:0 auto;display:grid;gap:10px}
.dm-faq details{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.dm-faq details[open]{border-color:var(--blue);box-shadow:0 6px 18px rgba(76,107,216,.12)}
.dm-faq summary{cursor:pointer;padding:18px 54px 18px 22px;font-weight:700;color:var(--navy);list-style:none;position:relative;font-size:1.03rem}
.dm-faq summary::-webkit-details-marker{display:none}
.dm-faq summary::after{content:"+";position:absolute;right:16px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:var(--pale);color:var(--blue);display:flex;align-items:center;justify-content:center;font-size:1.3rem;line-height:1}
.dm-faq details[open] summary::after{content:"\\2212";background:var(--orange);color:#fff}
.dm-faq .a{padding:0 22px 18px}
.dm-faq .a p{margin:0}

/* enquiry */
.dm-enq{display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:start}
.dm-enq .form{background:#fff;color:var(--body);border-radius:var(--r);border-bottom-right-radius:40px;padding:28px;min-height:300px}
.dm-contact{list-style:none!important;padding:0!important;margin:20px 0 0!important;display:grid;gap:12px}
.dm-contact li{display:flex;gap:12px;align-items:center;margin:0!important;font-weight:700}
.dm-contact a{color:#fff!important;text-decoration:none}
.dm-contact .dm-ic{width:42px;height:42px;margin:0;background:rgba(255,255,255,.15);color:#fff}
.dm-contact .dm-ic svg{width:22px;height:22px}
#dm-hsform .hs-form fieldset{max-width:none!important}
#dm-hsform .hs-form-field{margin:0 0 14px!important}
#dm-hsform label{font-family:"Asap",Arial,sans-serif!important;font-weight:700!important;font-size:.93rem!important;color:var(--navy)!important}
#dm-hsform .hs-input{width:100%!important;font-family:"Asap",Arial,sans-serif!important;font-size:1rem!important;border:1.5px solid #c3c8dc!important;border-radius:8px!important;padding:12px 14px!important;height:auto!important}
#dm-hsform .hs-button{width:100%!important;background:var(--orange)!important;border:0!important;border-radius:999px!important;color:#fff!important;font-weight:700!important;font-size:1.05rem!important;padding:14px 24px!important}

@media (max-width:1050px){
 .dm-herogrid{grid-template-columns:1fr 340px;gap:30px}
 .dm-g4,.dm-plans,.dm-stats{grid-template-columns:repeat(2,1fr)}
 .dm-g3,.dm-roles,.dm-soon{grid-template-columns:repeat(2,1fr)}
 .dm-steps{grid-template-columns:repeat(3,1fr)}.dm-steps::before{display:none}
 .dm-factgrid,.dm-enq{grid-template-columns:1fr}
}
@media (max-width:760px){
 .dm-band{padding:44px 0}.dm-law{padding-top:90px}
 .dm-hero{border-bottom-right-radius:30px;margin-bottom:-40px;padding-bottom:60px}
 .dm-herogrid,.dm-ticks,.dm-two,.dm-los,.dm-g2,.dm-g3,.dm-roles,.dm-soon,.dm-steps,.dm-facts{grid-template-columns:1fr}
 .dm-clock{grid-template-columns:1fr 1fr}
 .dm-lo.wide{grid-column:auto}
 .dm-step .box{height:auto}
 .dm-wrap{padding:0 18px}
 .dm-stat{min-width:0;padding:20px 10px}.dm-stat .n{font-size:1.7rem}.dm-plans{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){.dm *{transition:none!important}}
`;
  var s = document.createElement('style');
  s.id = 'dm-page-css';
  s.textContent = css;
  document.head.appendChild(s);

  var root = document.getElementById('dm-page');
  if (!root) return;

  /* Undo WordPress auto formatting: empty paragraphs and line breaks leave gaps */
  function tidy() {
    Array.prototype.slice.call(root.querySelectorAll('p')).forEach(function (p) {
      if (!p.textContent.trim() && !p.querySelector('img,iframe,a,span')) p.remove();
    });
    Array.prototype.slice.call(root.querySelectorAll('br')).forEach(function (b) { b.remove(); });
    var sib = root.previousElementSibling;
    while (sib && (sib.tagName === 'P' || sib.tagName === 'BR') && !sib.textContent.trim()) {
      var prev = sib.previousElementSibling; sib.remove(); sib = prev;
    }
  }

  /* Stretch every band to the full window width, wherever the theme places the content */
  function fit() {
    var w = document.documentElement.clientWidth;
    var left = root.getBoundingClientRect().left + window.pageXOffset;
    Array.prototype.slice.call(root.querySelectorAll('.dm-band')).forEach(function (b) {
      b.style.width = w + 'px';
      b.style.marginLeft = (-left) + 'px';
    });
  }

  /* HubSpot enquiry form */
  var HS = { portalId: '19996504', formId: '2d40610d-1042-49f1-a169-937a4e4b5b5e' };
  function buildForm() {
    var box = document.getElementById('dm-hsform');
    if (!box || box.querySelector('form,iframe')) return;
    function create() {
      try { window.hbspt.forms.create({ portalId: HS.portalId, formId: HS.formId, region: 'na1', target: '#dm-hsform' }); } catch (e) {}
    }
    if (window.hbspt && window.hbspt.forms) return create();
    var sc = document.createElement('script');
    sc.src = 'https://js.hsforms.net/forms/embed/v2.js';
    sc.charset = 'utf-8';
    sc.onload = create;
    document.head.appendChild(sc);
  }

  function init() { tidy(); fit(); buildForm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
})();
