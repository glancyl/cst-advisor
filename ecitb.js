/* CST Training · ECITB regulated diplomas · shared script for all four ECITB qualification pages · v3 · 15 Dec 2026 (key facts columns level; related cards fixed in v2)
   Pages: L2 Introduction to Welding, L3 Plate Welding, L2 Erecting Steelwork Components, L3 Lifting, Positioning and Installing (Erecting).
   Styles and icons are injected here because BoldGrid strips <style> tags and empty markup. */
(function () {
  if (document.getElementById('ec-page-css')) return;
  var css = `
/* Palette from the live hubs: blue #4c6bd8, navy #1d2560, orange #ff8c04, light #f4f5f9, pale #e9ebf5.
   Every rule is scoped to .ec, so the BoldGrid theme is untouched. */
@import url("https://fonts.googleapis.com/css2?family=Alata&family=Asap:wght@400;600;700&display=swap");
.ec{--navy:#1d2560;--blue:#4c6bd8;--orange:#ff8c04;--light:#f4f5f9;--pale:#e9ebf5;--line:#dcdfea;--body:#3D4665;--muted:#6B7394;--r:14px;font-family:"Asap",Arial,sans-serif!important;color:var(--body);font-size:16px;line-height:1.55;margin:0!important;padding:0!important}
.ec *,.ec *::before,.ec *::after{box-sizing:border-box}
.ec h1,.ec h2,.ec h3,.ec h4{font-family:"Asap",Arial,sans-serif!important;font-weight:700!important;color:var(--navy);margin:0;letter-spacing:0}
.ec h1{font-size:clamp(1.8rem,3.4vw,2.5rem)!important;line-height:1.15!important}
.ec h2{font-size:clamp(1.6rem,3.2vw,2.3rem)!important;line-height:1.2!important;margin-bottom:12px!important}
.ec h3{font-size:1.15rem!important;line-height:1.3!important;margin:0 0 8px!important}
.ec p{margin:0 0 .8em}
.ec a{color:inherit}
.ec p:empty,.ec br{display:none}
.ec :focus-visible{outline:3px solid var(--orange);outline-offset:2px}

/* full width bands: JS sets exact offsets, CSS calc is the fallback */
.ec-band{position:relative;width:100vw;margin-left:calc(50% - 50vw);padding:60px 0}
.ec-wrap{max-width:1240px;margin:0 auto;padding:0 28px}
.ec-head{text-align:center;max-width:860px;margin:0 auto 34px}
.ec-head p{font-size:1.08rem;margin:0}
.ec-eyebrow{display:inline-block!important;font-weight:700;font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:var(--orange);margin-bottom:10px}
.ec-white{background:#fff}.ec-light{background:var(--light)}.ec-pale{background:var(--pale)}
.ec-navy{background:var(--navy);color:#fff}.ec-blue{background:var(--blue);color:#fff}
.ec-navy h2,.ec-navy h3,.ec-blue h2,.ec-blue h3{color:#fff}
.ec-blue .ec-eyebrow{color:#fff;opacity:.9}

/* buttons */
.ec-btn{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:999px;font-weight:700;font-size:1rem;text-decoration:none!important;border:2px solid transparent;transition:background .15s,color .15s;line-height:1.2;cursor:pointer;text-align:center}
.ec-btn.or{background:var(--orange);border-color:var(--orange);color:#fff!important}.ec-btn.or:hover{background:#e67d00;border-color:#e67d00}
.ec-btn.navy{background:var(--navy);border-color:var(--navy);color:#fff!important}.ec-btn.navy:hover{background:#151c4d}
.ec-btn.gh{background:transparent;border-color:#fff;color:#fff!important}.ec-btn.gh:hover{background:rgba(255,255,255,.14)}
.ec-btn.wh{background:#fff;border-color:#fff;color:var(--navy)!important}.ec-btn.wh:hover{background:var(--pale)}
.ec-ctas{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:30px}
.ec-ctas.left{justify-content:flex-start}
.ec-ctanote{flex:0 0 100%;text-align:center;margin:0 0 4px;font-weight:700;color:var(--navy)}
/* BoldGrid wraps buttons and badges in <p>: neutralise it */
.ec-ctas>p,.ec-step>p,.ec-pricecard .btns>p,.ec-rel>p{margin:0!important;padding:0!important;display:contents}
.ec-card>p:first-child:empty{display:none}

/* hero */
.ec-hero{background:var(--blue);color:#fff;padding:54px 0 70px;border-bottom-right-radius:60px;z-index:2;margin-bottom:-60px}
.ec-herogrid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:48px;align-items:stretch}
.ec-hero h1{color:#fff!important}
.ec-hero .lede{font-size:1.12rem;margin:16px 0 0}
.ec-ticks{list-style:none!important;margin:20px 0 0!important;padding:0!important;display:grid;grid-template-columns:1fr 1fr;gap:10px 20px}
.ec-ticks li{display:flex;gap:10px;align-items:flex-start;font-weight:700;margin:0!important;list-style:none!important}
.ec-ticks li::before{content:"";flex:0 0 22px;height:22px;margin-top:1px;border-radius:50%;background:var(--orange) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/22px no-repeat}
.ec-trust{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.ec-trust .ec-chip{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:6px 14px;font-size:.88rem;font-weight:600}
.ec-pricecard{display:flex;flex-direction:column;background:#fff;color:var(--body);border-radius:var(--r);border-bottom-right-radius:40px;border-top:6px solid var(--orange);padding:28px 28px 30px;box-shadow:0 18px 40px rgba(20,27,71,.28)}
.ec-pricecard .from{font-size:.85rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.ec-price{font-family:"Alata","Asap",sans-serif;font-size:3rem;color:var(--navy);line-height:1;margin:6px 0 4px}
.ec-price small{font-family:"Asap",sans-serif;font-size:1.05rem;color:var(--muted)}
.ec-pricecard .save{display:inline-block!important;background:#eef1fb;color:var(--blue);border:1px solid #c9d3f3;border-radius:6px;font-weight:700;font-size:.85rem;padding:4px 10px;margin:6px 0 14px;align-self:flex-start}
.ec-pricecard ul{list-style:none!important;padding:0!important;margin:0 0 18px!important;display:grid;gap:8px}
.ec-pricecard li{display:flex;gap:10px;margin:0!important;font-weight:600;color:var(--navy)}
.ec-pricecard li::before{content:"";flex:0 0 18px;height:18px;margin-top:2px;border-radius:50%;background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat}
.ec-pricecard .btns{margin-top:auto;display:grid;gap:10px}
.ec-pricecard .btns .ec-btn{width:100%}

/* why it matters: stat tiles and glass cards */
.ec-why{padding-top:120px}
.ec-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:6px 0 26px}
.ec-tiles .t{background:#fff;color:var(--body);border-radius:var(--r);padding:24px 18px 22px;text-align:center;border-bottom:5px solid var(--orange)}
.ec-tiles .n{display:block!important;font-family:"Alata","Asap",sans-serif;font-size:2.8rem;line-height:1;color:var(--navy)}
.ec-tiles .u{display:block!important;font-weight:700;font-size:.78rem;text-transform:uppercase;letter-spacing:.1em;color:var(--blue);margin:8px 0 6px}
.ec-tiles .d{display:block!important;font-weight:600;color:var(--navy)}
.ec-two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.ec-glass{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:var(--r);padding:24px}
.ec-glass p{margin:0;color:#e3e7f6}
.ec-band-note{display:flex;gap:14px;align-items:flex-start;background:var(--orange);color:#fff;border-radius:10px;padding:16px 20px;margin-top:18px;font-weight:600}
.ec-band-note b{white-space:nowrap}

/* icon cards */
.ec-grid{display:grid;gap:20px}
.ec-g3{grid-template-columns:repeat(3,1fr)}.ec-g2{grid-template-columns:repeat(2,1fr)}
.ec-card{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:26px;transition:transform .15s,box-shadow .15s}
.ec-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(29,37,96,.1)}
.ec-card p{margin:0}
.ec-ic{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:14px;background:var(--pale);color:var(--blue);margin-bottom:14px}
.ec-ic svg{width:28px;height:28px}
.ec-card.accent{border-top:5px solid var(--orange)}

/* who it's for */
.ec-roles{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.ec-role{display:flex;align-items:center;gap:14px;background:#fff;border-radius:12px;padding:16px 18px;border-left:5px solid var(--orange);font-weight:700;color:var(--navy);box-shadow:0 4px 14px rgba(29,37,96,.06)}
.ec-role .ec-ic{width:42px;height:42px;margin:0;border-radius:10px;flex:0 0 42px}
.ec-role .ec-ic svg{width:22px;height:22px}
.ec-callout{max-width:900px;margin:26px auto 0;background:#fff6ea;border:1px solid #ffc77f;border-radius:10px;padding:16px 20px;text-align:center;color:#3a3f55}

/* units */
.ec-los{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.ec-lo{display:flex;gap:18px;background:#fff;border-radius:var(--r);padding:22px 24px;border:1px solid var(--line)}
.ec-lo .num{flex:0 0 48px;height:48px;border-radius:50%;background:var(--navy);color:#fff;display:flex!important;align-items:center;justify-content:center;font-family:"Alata","Asap",sans-serif;font-size:1.3rem;box-shadow:0 0 0 5px var(--pale)}
.ec-lo p{margin:0}
.ec-lo .code{display:inline-block!important;font-size:.76rem;font-weight:700;letter-spacing:.06em;color:var(--blue);background:var(--pale);border-radius:6px;padding:2px 8px;margin-bottom:8px}
.ec-lo.wide{grid-column:1/-1;background:var(--navy);border-color:var(--navy);color:#e3e7f6}
.ec-lo.wide h3{color:#fff}.ec-lo.wide .num{background:var(--orange);box-shadow:0 0 0 5px rgba(255,255,255,.15)}
.ec-lo.wide .code{background:rgba(255,255,255,.14);color:#fff}

/* route timeline */
.ec-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;position:relative}
.ec-steps::before{content:"";position:absolute;top:29px;left:10%;right:10%;height:3px;background:repeating-linear-gradient(to right,var(--orange) 0 10px,transparent 10px 18px)}
.ec-step{position:relative;text-align:center}
.ec-step .n{position:relative;z-index:1;display:inline-flex!important;align-items:center;justify-content:center;min-width:60px;height:60px;padding:0 18px;border-radius:999px;white-space:nowrap;background:var(--orange);color:#fff;font-family:"Alata","Asap",sans-serif;font-size:1.05rem;box-shadow:0 0 0 6px var(--navy);margin-bottom:16px}
.ec-step .box{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:var(--r);padding:18px 16px;text-align:left;height:calc(100% - 76px)}
.ec-step ul{list-style:none!important;padding:0!important;margin:0!important;display:grid;gap:6px;font-size:.93rem;color:#e3e7f6}
.ec-step li{position:relative;padding-left:16px;margin:0!important}
.ec-step li::before{content:"";position:absolute;left:0;top:.6em;width:7px;height:7px;border-radius:50%;background:var(--orange)}

/* facts */
.ec-facthead{margin:0 0 20px}
.ec-factgrid{display:grid;grid-template-columns:1.2fr 1fr;gap:30px;align-items:stretch}
.ec-facts{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.ec-fact{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.ec-fact .k{display:block!important;font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--blue)}
.ec-fact .v{display:block!important;font-weight:700;color:var(--navy);margin-top:3px}
.ec-fact.full{grid-column:1/-1}
.ec-side{display:flex;flex-direction:column;background:var(--navy);color:#e3e7f6;border-radius:var(--r);border-bottom-right-radius:40px;padding:28px}
.ec-side h3{color:#fff}
.ec-side .ec-ctas{margin-top:auto;padding-top:24px}
.ec-side ul{list-style:none!important;padding:0!important;margin:12px 0 0!important;display:grid;gap:10px}
.ec-side li{display:flex;gap:10px;margin:0!important}
.ec-side li::before{content:"";flex:0 0 20px;height:20px;margin-top:2px;border-radius:50%;background:var(--orange) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 2.8 6-6.3' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/20px no-repeat}

/* stats */
.ec-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.ec-stat{text-align:center;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:var(--r);padding:26px 16px}
.ec-stat .n{display:block!important;font-family:"Alata","Asap",sans-serif;font-size:2.4rem;line-height:1;color:#fff}
.ec-stat .l{display:block!important;margin-top:8px;font-weight:600;color:#eef1ff}

/* related qualifications */
.ec-rel{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:6px}
.ec-relcard{position:relative;display:flex!important;flex-direction:column;transition:background .15s,transform .15s}
.ec-relcard:hover{background:rgba(255,255,255,.15);transform:translateY(-3px)}
.ec-relcard p{flex:1 1 auto}
.ec-relcard .go{text-decoration:none!important}
.ec-relcard .go::after{content:"";position:absolute;inset:0;border-radius:var(--r)}
.ec-rel h3{color:#fff}
.ec-rel .lvl{display:inline-block!important;align-self:flex-start;background:var(--orange);color:#fff;font-weight:700;font-size:.78rem;border-radius:6px;padding:3px 10px;margin-bottom:10px;text-transform:uppercase;letter-spacing:.06em}
.ec-rel .go{display:inline-block!important;margin-top:12px;font-weight:700;color:#fff}

/* faq */
.ec-faq{max-width:920px;margin:0 auto;display:grid;gap:10px}
.ec-faq details{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.ec-faq details[open]{border-color:var(--blue);box-shadow:0 6px 18px rgba(76,107,216,.12)}
.ec-faq summary{cursor:pointer;padding:18px 54px 18px 22px;font-weight:700;color:var(--navy);list-style:none;position:relative;font-size:1.03rem}
.ec-faq summary::-webkit-details-marker{display:none}
.ec-faq summary::after{content:"+";position:absolute;right:16px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:var(--pale);color:var(--blue);display:flex;align-items:center;justify-content:center;font-size:1.3rem;line-height:1}
.ec-faq details[open] summary::after{content:"\\2212";background:var(--orange);color:#fff}
.ec-faq .a{padding:0 22px 18px}
.ec-faq .a p{margin:0}

/* enquiry */
.ec-enq{display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:start}
.ec-enq .form{background:#fff;color:var(--body);border-radius:var(--r);border-bottom-right-radius:40px;padding:28px;min-height:300px}
.ec-contact{list-style:none!important;padding:0!important;margin:20px 0 0!important;display:grid;gap:12px}
.ec-contact li{display:flex;gap:12px;align-items:center;margin:0!important;font-weight:700}
.ec-contact a{color:#fff!important;text-decoration:none}
.ec-contact .ec-ic{width:42px;height:42px;margin:0;background:rgba(255,255,255,.15);color:#fff}
.ec-contact .ec-ic svg{width:22px;height:22px}
#ec-hsform .hs-form fieldset{max-width:none!important}
#ec-hsform .hs-form-field{margin:0 0 14px!important}
#ec-hsform label{font-family:"Asap",Arial,sans-serif!important;font-weight:700!important;font-size:.93rem!important;color:var(--navy)!important}
#ec-hsform .hs-input{width:100%!important;font-family:"Asap",Arial,sans-serif!important;font-size:1rem!important;border:1.5px solid #c3c8dc!important;border-radius:8px!important;padding:12px 14px!important;height:auto!important}
#ec-hsform .hs-button{width:100%!important;background:var(--orange)!important;border:0!important;border-radius:999px!important;color:#fff!important;font-weight:700!important;font-size:1.05rem!important;padding:14px 24px!important}

@media (max-width:1050px){
 .ec-herogrid{grid-template-columns:1fr 340px;gap:30px}
 .ec-stats,.ec-tiles{grid-template-columns:repeat(2,1fr)}
 .ec-g3,.ec-roles,.ec-rel{grid-template-columns:repeat(2,1fr)}
 .ec-steps{grid-template-columns:repeat(3,1fr)}.ec-steps::before{display:none}
 .ec-factgrid,.ec-enq{grid-template-columns:1fr}
}
@media (max-width:760px){
 .ec-band{padding:44px 0}.ec-why{padding-top:90px}
 .ec-hero{border-bottom-right-radius:30px;margin-bottom:-40px;padding-bottom:60px}
 .ec-herogrid,.ec-ticks,.ec-two,.ec-los,.ec-g2,.ec-g3,.ec-roles,.ec-rel,.ec-steps,.ec-facts{grid-template-columns:1fr}
 .ec-tiles{grid-template-columns:1fr 1fr}.ec-tiles .n{font-size:2.2rem}
 .ec-lo.wide{grid-column:auto}
 .ec-step .box{height:auto}
 .ec-band-note{flex-direction:column;gap:4px}
 .ec-wrap{padding:0 18px}
 .ec-stat{min-width:0;padding:20px 10px}.ec-stat .n{font-size:1.7rem}
}
@media (prefers-reduced-motion:reduce){.ec *{transition:none!important}}
`;
  var s = document.createElement('style');
  s.id = 'ec-page-css';
  s.textContent = css;
  document.head.appendChild(s);

  var root = document.getElementById('ec-page');
  if (!root) return;

  /* Undo WordPress auto formatting: empty paragraphs and line breaks leave gaps */
  function tidy() {
    Array.prototype.slice.call(root.querySelectorAll('p')).forEach(function (p) {
      if (!p.textContent.replace(/ /g, '').trim() && !p.querySelector('img,iframe,a,span,svg')) p.remove();
    });
    Array.prototype.slice.call(root.querySelectorAll('br')).forEach(function (b) { b.remove(); });
    var sib = root.previousElementSibling;
    while (sib && (sib.tagName === 'P' || sib.tagName === 'BR') && !sib.textContent.trim()) {
      var prev = sib.previousElementSibling; sib.remove(); sib = prev;
    }
  }

  /* Icons are added here because the WordPress editor strips empty icon markup */
  var P = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
    witness: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 11l2 2 4-4"/>',
    q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a4.5 4.5 0 0 1 6.5-4"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    hat: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M10 10V6h4v4"/>',
    hook: '<path d="M12 2v8"/><path d="M8 2h8"/><path d="M12 10a4 4 0 1 1-4 4"/>',
    beam: '<path d="M3 5h18M3 19h18M12 5v14M8 5v2M16 5v2M8 19v-2M16 19v-2"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    bolt: '<path d="M14 3l7 7-4 4-7-7z"/><path d="M10 7l-7 7 4 4 7-7"/><circle cx="17.5" cy="6.5" r="1"/>',
    layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 14 10"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    steps: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    height: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
    cert: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 12h6"/><circle cx="16" cy="17" r="3"/><path d="M15 19.5V22l1-.6 1 .6v-2.5"/>'
  };
  function addIcons() {
    Array.prototype.slice.call(root.querySelectorAll('[data-icon]')).forEach(function (el) {
      var k = el.getAttribute('data-icon');
      if (!ICONS[k] || el.querySelector('.ec-ic')) return;
      /* remove any stray icon remains or &nbsp; left by the editor */
      Array.prototype.slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType === 1 && n.tagName.toLowerCase() === 'svg') n.remove();
        else if (n.nodeType === 3 && !n.textContent.replace(/ /g, '').trim()) n.remove();
        else if (n.nodeType === 1 && n.tagName === 'P' && !n.textContent.replace(/ /g, '').trim()) n.remove();
      });
      var f = el.firstChild;
      if (f && f.nodeType === 3) f.textContent = f.textContent.replace(/^[\s ]+/, '');
      var sp = document.createElement('span');
      sp.className = 'ec-ic';
      sp.innerHTML = P + ICONS[k] + '</svg>';
      el.insertBefore(sp, el.firstChild);
    });
  }

  /* Stretch every band to the full window width, wherever the theme places the content */
  function fit() {
    var w = document.documentElement.clientWidth;
    var left = root.getBoundingClientRect().left + window.pageXOffset;
    Array.prototype.slice.call(root.querySelectorAll('.ec-band')).forEach(function (b) {
      b.style.width = w + 'px';
      b.style.marginLeft = (-left) + 'px';
    });
  }

  /* HubSpot enquiry form (NVQ hub form, approved by Liam for the ECITB pages) */
  var HS = { portalId: '19996504', formId: '2d40610d-1042-49f1-a169-937a4e4b5b5e' };
  function buildForm() {
    var box = document.getElementById('ec-hsform');
    if (!box || box.querySelector('form,iframe')) return;
    function create() {
      try { window.hbspt.forms.create({ portalId: HS.portalId, formId: HS.formId, region: 'na1', target: '#ec-hsform' }); } catch (e) {}
    }
    if (window.hbspt && window.hbspt.forms) return create();
    var sc = document.createElement('script');
    sc.src = 'https://js.hsforms.net/forms/embed/v2.js';
    sc.charset = 'utf-8';
    sc.onload = create;
    document.head.appendChild(sc);
  }

  /* Hide empty sections the editor leaves after the page, which show as a white bar */
  function hideEmptyAfter() {
    var el = root;
    while (el && el.parentNode && el !== document.body) {
      var sib = el.nextElementSibling;
      while (sib) {
        var c = sib.cloneNode(true);
        Array.prototype.slice.call(c.querySelectorAll('script,style')).forEach(function (n) { n.remove(); });
        if (sib.tagName !== 'SCRIPT' && !c.textContent.replace(/ /g, '').trim() && !c.querySelector('img,iframe,form,video,svg')) sib.style.display = 'none';
        sib = sib.nextElementSibling;
      }
      el = el.parentNode;
      if (el.classList && (el.classList.contains('entry-content') || el.tagName === 'MAIN' || el.tagName === 'ARTICLE')) break;
    }
  }

  function init() { tidy(); addIcons(); hideEmptyAfter(); fit(); buildForm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
})();
