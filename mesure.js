/* Mesure d'audience facultative : aucune balise Google avant consentement. */
(function () {
  'use strict';
  var ID = 'G-X3HEWZ36PD';
  var KEY = 'gueritee_mesure_v1';
  var HOSTS = ['veila.fr', 'www.veila.fr'];
  if (!HOSTS.includes(location.hostname)) return;
  var copy = ['Mesure d’audience', 'Avec votre accord, Google Analytics mesure les pages consultées et la localisation approximative. Votre choix n’a aucun effet sur la consultation du site.', 'Refuser', 'Accepter', 'Changer mon choix', '#confidentialite'];
  var blocked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  var choice = null;
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.expires > Date.now() && ['accepted','refused'].includes(saved.choice)) choice = saved.choice; } catch (_) {}
  function store(value) { choice = value; try { localStorage.setItem(KEY, JSON.stringify({choice:value, expires:Date.now()+180*86400000})); } catch (_) {} }
  function clearCookies() { document.cookie.split(';').forEach(function(part){var name=part.split('=')[0].trim();if(/^_ga(?:_|$)/.test(name))document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure';}); }
  function gtag() { window.dataLayer.push(arguments); }
  function safePage() { return location.origin+location.pathname; }
  function safeTitle() { return document.title; }
  function start() {
    if (blocked || choice !== 'accepted' || window.gtag) return;
    window.dataLayer = window.dataLayer || []; window.gtag = gtag;
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    gtag('event','page_view',{send_to:ID,page_location:safePage(),page_referrer:document.referrer ? (function(){try{return new URL(document.referrer).origin+'/';}catch(_){return '';}})() : '',page_title:safeTitle()});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  var css=document.createElement('style');css.textContent='.mesure-choix{position:fixed;z-index:5000;left:1rem;right:1rem;bottom:1rem;max-width:38rem;margin:auto;padding:1rem 1.2rem;background:#fff;color:#15233c;border:1px solid #b8c2ce;border-radius:12px;box-shadow:0 6px 28px #0003;font:15px/1.5 system-ui,sans-serif}.mesure-choix[hidden]{display:none}.mesure-choix p{margin:.5rem 0}.mesure-actions{display:flex;gap:.6rem;flex-wrap:wrap}.mesure-actions button,.mesure-reglages{cursor:pointer;padding:.5rem .9rem;border:1px solid #344d6a;border-radius:8px;background:#fff;color:#15233c;font:inherit}.mesure-reglages{margin:.7rem 0}.mesure-actions button:last-child{background:#15233c;color:#fff}';document.head.appendChild(css);
  var box=document.createElement('aside');box.className='mesure-choix';box.setAttribute('aria-label',copy[0]);
  var h=document.createElement('strong');h.textContent=copy[0];var p=document.createElement('p');p.textContent=copy[1];var more=document.createElement('a');more.href=copy[5];more.textContent=copy[0];
  var actions=document.createElement('div');actions.className='mesure-actions';var no=document.createElement('button');no.type='button';no.textContent=copy[2];var yes=document.createElement('button');yes.type='button';yes.textContent=copy[3];actions.append(no,yes);box.append(h,p,more,actions);document.body.appendChild(box);
  var settings=document.createElement('button');settings.type='button';settings.className='mesure-reglages';settings.textContent=copy[4];(document.querySelector('footer')||document.body).appendChild(settings);
  function refresh(){box.hidden=choice!==null||blocked;yes.disabled=blocked;}refresh();
  no.addEventListener('click',function(){store('refused');window['ga-disable-'+ID]=true;clearCookies();box.hidden=true;settings.focus();});
  yes.addEventListener('click',function(){if(blocked)return;store('accepted');if(window.gtag){location.reload();return;}start();box.hidden=true;settings.focus();});
  settings.addEventListener('click',function(){box.hidden=false;no.focus();});
  window.addEventListener('storage',function(e){if(e.key!==KEY)return;var was=choice;try{var v=JSON.parse(e.newValue);choice=v&&v.expires>Date.now()?v.choice:null;}catch(_){choice=null;}if(was==='accepted'&&choice!=='accepted')location.reload();else{refresh();start();}});
  start();
})();
