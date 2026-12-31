// ===== HelpWave site data — ROZ YAHIN UPDATE KARO =====
var TOTAL_RECEIVED = 15;  // ab tak verified aaya (₹)
var TOTAL_SPENT    = 0;   // ab tak kharch (₹)
var DREAM_TOTAL    = 100000;
var PSU_TOTAL      = 5000;
// Har din ki entry aise: { d: '30 Dec', t: 'Campaign Update', a: 150 }
var UPDATES = [
  { d: '31 Dec', t: 'Deepak ji – pehli madad ❤️', a: 15 }
];

function fmt(n){ return '₹' + n.toLocaleString('en-IN'); }
function pctTxt(p, suffix){
  // chhote amounts par bhi asli number dikhaye (0.02%, 0.3%) — round-off se 0% nahi dikhega
  var v = (p >= 1) ? Math.round(p) : Math.round(p * 100) / 100;
  return v + suffix;
}

document.getElementById('yr').textContent = new Date().getFullYear();

// progress
var received = TOTAL_RECEIVED, spent = TOTAL_SPENT, balance = received - spent;
document.getElementById('stRaised').textContent  = fmt(received);
document.getElementById('stReceived').textContent = fmt(received);
document.getElementById('stSpent').textContent    = fmt(spent);
document.getElementById('stBalance').textContent  = fmt(balance);
document.getElementById('stLeft').textContent     = fmt(Math.max(0, DREAM_TOTAL - received));
document.getElementById('stGoalLeft').textContent = fmt(Math.max(0, DREAM_TOTAL - received));
var pDream = Math.min(100, received / DREAM_TOTAL * 100);
document.getElementById('barDream').style.width = pDream + '%';
document.getElementById('pctDream').textContent = pctTxt(pDream, '% of dream');
var psuLeft = Math.max(0, PSU_TOTAL - received);
var pPsu = Math.min(100, received / PSU_TOTAL * 100);
document.getElementById('barPsu').style.width = pPsu + '%';
document.getElementById('pctPsu').textContent = pctTxt(pPsu, '% raised');
document.getElementById('psuLeft').textContent = fmt(psuLeft) + ' remaining';

// daily updates table
var body = document.getElementById('updatesBody');
if (UPDATES.length === 0) {
  document.getElementById('updatesEmpty').style.display = 'block';
} else {
  document.getElementById('updatesEmpty').style.display = 'none';
  UPDATES.forEach(function(u){
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + u.d + '</td><td>' + u.t + '</td><td>' + fmt(u.a) + '</td>';
    body.appendChild(tr);
  });
}

// copy UPI
function copyUpi(){
  var upi = 'nitinsonkar811@nyes';
  var btn = document.getElementById('copyBtn');
  function done(){ btn.textContent = 'COPIED ✓'; setTimeout(function(){ btn.textContent = 'COPY UPI ID'; }, 1600); }
  function fallback(){
    var i = document.createElement('input'); i.value = upi; document.body.appendChild(i);
    i.select(); try { document.execCommand('copy'); done(); } catch(e){ btn.textContent = upi; }
    document.body.removeChild(i);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(upi).then(done).catch(fallback);
  } else { fallback(); }
}

// share page
function sharePage(){
  var data = { title: 'HelpWave – Every Small Help Makes a Difference',
               text: 'HelpWave – Small Help, Big Dreams! Ek nazar dekho:', url: location.href };
  if (navigator.share) { navigator.share(data).catch(function(){}); }
  else if (navigator.clipboard) { navigator.clipboard.writeText(location.href); alert('Link copy ho gaya!'); }
  else { prompt('Ye link copy kar lo:', location.href); }
}

// faq accordion
function faq(btn){ btn.parentElement.classList.toggle('open'); }

// ===== single language toggle: button shows the language it switches TO =====
function setLang(lang){
  document.querySelectorAll('[data-en]').forEach(function(el){
    if (!el.dataset.hi) { el.dataset.hi = el.textContent; }
    el.textContent = (lang === 'en') ? el.dataset.en : el.dataset.hi;
  });
  document.documentElement.lang = lang;
  var b = document.getElementById('langBtn');
  if (b) {
    b.textContent = (lang === 'en') ? 'हिंदी' : 'EN';
    b.setAttribute('aria-label', lang === 'en' ? 'Switch to Hindi' : 'Switch to English');
  }
  try { localStorage.setItem('hw_lang', lang); } catch(e){}
}
function toggleLang(){
  var cur = 'hi';
  try { cur = localStorage.getItem('hw_lang') || 'hi'; } catch(e){}
  setLang(cur === 'en' ? 'hi' : 'en');
}
(function(){
  var lang = 'hi';
  try { lang = localStorage.getItem('hw_lang') || 'hi'; } catch(e){}
  setLang(lang);
})();
