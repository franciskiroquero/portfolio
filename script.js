const $ = (s, r = document) => r.querySelector(s);

/* ---------- navigation ---------- */
const views = document.querySelectorAll('.view'), navs = document.querySelectorAll('.nav'), stage = $('#stage');
const ORDER = ['bio', 'ach', 'family'];
const TITLES = { bio: 'Personal Information', ach: 'Achievements', family: 'Family' };
let cur = 'home';
function show(id){
  if(!document.getElementById(id)) id = 'home';
  cur = id;
  views.forEach(v => v.classList.toggle('show', v.id === id));
  navs.forEach(n => n.classList.toggle('active', n.dataset.go === id));
  stage.classList.toggle('sub', id !== 'home');
  const i = ORDER.indexOf(id), last = i === ORDER.length - 1;
  $('#crumb').textContent = i < 0 ? '' : `${TITLES[id]} · ${i + 1} of ${ORDER.length}`;
  $('#prev').hidden = i < 1;
  $('#nl').textContent = last ? '' : 'Next: ';
  $('#nt').textContent = last ? 'Back to home' : TITLES[ORDER[i + 1]];
  history.replaceState(null, '', '#' + id);
}
const step = d => { const i = ORDER.indexOf(cur); if(i >= 0) show(ORDER[i + d] || 'home'); };
$('#next').addEventListener('click', () => step(1));
$('#prev').addEventListener('click', () => step(-1));
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if(b) show(b.dataset.go); });
show(location.hash.slice(1) || 'home');
window.addEventListener('hashchange', () => show(location.hash.slice(1) || 'home'));

/* ---------- theme (only changes the visitor's own view) ---------- */
const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if(t) root.dataset.theme = t; } catch(e){}
$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch(e){}
});

/* ---------- photos (view only, listed in data.js) ---------- */
document.querySelectorAll('.photo[data-key]').forEach(box => {
  const src = PHOTOS[box.dataset.key];
  if(src){ $('img', box).src = src; box.classList.add('has'); }
});
const thumb = (key, cls, label) => {
  const s = PHOTOS[key];
  return `<span class="${cls}">${s ? `<img src="${s}" alt="" draggable="false">` : `<b>${label}</b>`}</span>`;
};
const initials = n => { const w = n.replace(/[^\w\s]/g, '').trim().split(/\s+/); return (w[0]?.[0] || '') + (w.length > 1 ? w[w.length - 1][0] : ''); };

/* ---------- age updates itself from the birthday (April 17, 2008) ---------- */
(() => {
  const n = new Date(); let age = n.getFullYear() - 2008;
  if(n < new Date(n.getFullYear(), 3, 17)) age--;
  document.querySelectorAll('[data-age]').forEach(el => el.textContent = age);
})();

/* ---------- achievements page ---------- */
function tile(a, k){
  const p = a.photos[0], n = a.photos.length;
  return `<button class="tl" data-ach="${k}" aria-label="${a.title}"><img src="${p.src}" alt="${p.cap || ''}" style="object-position:${a.pos || 'center 40%'}" draggable="false">
    ${a.photos.some(x => x.video) ? '<span class="play">▶</span>' : ''}${n > 1 ? `<span class="more">${n} photos</span>` : ''}
    <span class="tcap"><b>${a.title}</b><em>${a.badge}</em><i>${a.date}</i></span></button>`;
}
function renderBoard(){
  $('#board').innerHTML = SCHOOLS.map((s, i) => {
    const list = ACHIEVEMENTS.map((a, k) => ({ a, k })).filter(x => x.a.school === i);
    const body = list.map(({ a, k }) => a.inProgress
      ? `<div class="tl prog"><span class="pdot"></span>${thumb('s4', 'plogo', 'UC')}<b class="pt">${a.title}</b><span class="badge live">${a.badge}</span><p>${a.desc}</p><div class="tags">${(a.tags || []).map(t => `<span>${t}</span>`).join('')}</div></div>`
      : tile(a, k)).join('');
    return `<section class="col c${i}">
      <header class="chead">
        <span class="step">0${i + 1}</span>
        <span class="slogo">${thumb('s' + (i + 1), 'lg', s.short)}</span>
        <div class="stitle"><small>${s.level} · ${s.years}</small><h3>${s.name}</h3></div>
        <div class="pills">${(s.honors || []).map(h => `<b>${h}</b>`).join('')}</div>
      </header>
      <div class="tiles t${i}">${body}</div>
    </section>`;
  }).join('');
}
renderBoard();

/* ---------- family page: everyone on one screen ---------- */
const ptile = (f, cls = '') => `<button class="tl ${cls}" data-zoom="${f.photo}" data-cap="${f.name}" aria-label="${f.name}"><img src="${f.photo}" alt="${f.name}" style="object-position:${f.pos}" draggable="false"><span class="tcap"><b>${f.name}</b><em>${f.role}</em><i>${f.sub}</i></span></button>`;
$('#fboard').innerHTML = `
  ${ptile(FAMILY.father, 'g-father')}${ptile(FAMILY.mother, 'g-mother')}
  ${ptile(FAMILY.together, 'g-hero')}<span class="heart">♥</span>
  ${ptile(FAMILY.siblings, 'g-sib')}
  <div class="friends"><div class="fintro"><span class="pill">My friends</span><h3>The people who make every day fun</h3><p>Classmates, barkada and good company.</p></div>
    ${FRIENDS.map(f => `<button class="tl" data-zoom="${f.src}" data-cap="${f.cap}" aria-label="${f.cap}"><img src="${f.src}" alt="${f.cap}" style="object-position:${f.pos}" draggable="false"><span class="tcap"><i>${f.cap}</i></span></button>`).join('')}
  </div>`;

/* ---------- lightbox: photos and video, with previous / next ---------- */
const lb = $('#lb'), lbbody = $('#lbbody');
let lbK = 0, lbList = [], lbIdx = 0;
function lbShow(){
  const it = lbList[lbIdx];
  lbbody.innerHTML = it.video
    ? `<video src="${it.video}" poster="${it.src}" controls autoplay playsinline></video>`
    : `<img src="${it.src}" alt="${it.cap || ''}" draggable="false">`;
  $('#lbcap').textContent = it.cap || '';
  $('#lbp').hidden = $('#lbn').hidden = lbList.length < 2;
  $('#lbthumbs').innerHTML = lbList.length < 2 ? '' : lbList.map((p, j) => `<button class="${j === lbIdx ? 'on' : ''}" data-th="${j}"><img src="${p.src}" alt="" draggable="false"></button>`).join('');
}
function lbInfo(a){
  $('#lbinfo').innerHTML = `<small>${SCHOOLS[a.school].level} · ${SCHOOLS[a.school].name}</small><h3>${a.title}</h3>
    <div class="fmeta"><span class="badge">${a.badge}</span><span class="date">${a.date}</span></div>
    <p class="desc">${a.desc}</p>
    ${a.tags ? `<div class="tags">${a.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    ${a.stats ? `<div class="astats">${a.stats.map(x => `<div><b>${x.n}</b><span>${x.l}</span></div>`).join('')}</div>` : ''}
    ${(a.files || []).map(f => `<a class="fbtn" href="${f.src}" target="_blank" rel="noopener">${f.label}</a>`).join('')}
    ${a.team ? `<div class="team"><h5>${a.teamLabel || 'Team'}</h5><div>${a.team.map(n => `<span>${n}</span>`).join('')}</div></div>` : ''}`;
}
const lbMove = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
const lbClose = () => { lb.classList.remove('open'); lbbody.innerHTML = ''; };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-ach]'); if(!t) return;
  lbK = +t.dataset.ach; lbList = ACHIEVEMENTS[lbK].photos; lbIdx = 0;
  lb.classList.remove('solo'); lbInfo(ACHIEVEMENTS[lbK]); lbShow(); lb.classList.add('open');
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-zoom]'); if(!t) return;
  lbList = [{ src: t.dataset.zoom, cap: t.dataset.cap }]; lbIdx = 0;
  lb.classList.add('solo'); $('#lbinfo').innerHTML = ''; lbShow(); lb.classList.add('open');
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-th]'); if(!t) return;
  lbIdx = +t.dataset.th; lbShow();
});
$('#lbp').addEventListener('click', () => lbMove(-1));
$('#lbn').addEventListener('click', () => lbMove(1));
lb.addEventListener('click', e => { if(e.target === lb || e.target.id === 'lbx') lbClose(); });

document.addEventListener('keydown', e => {
  if(lb.classList.contains('open')){
    if(e.key === 'Escape') lbClose();
    if(e.key === 'ArrowRight') lbMove(1);
    if(e.key === 'ArrowLeft') lbMove(-1);
    return;
  }
  if(e.key === 'Escape') modal.classList.remove('open');
  if(modal.classList.contains('open')) return;
  if(e.key === 'ArrowRight') step(1);
  if(e.key === 'ArrowLeft') step(-1);
});

/* ---------- intro ---------- */
const intro = $('#intro');
function endIntro(){
  if(!intro || intro.classList.contains('out')) return;
  intro.classList.add('out');
  setTimeout(() => intro.remove(), 1000);
}
intro.addEventListener('click', endIntro);
document.addEventListener('keydown', e => { if(intro.isConnected && (e.key === 'Enter' || e.key === ' ')) endIntro(); });
setTimeout(endIntro, 3700);

/* ---------- story text shrinks just enough to fit the home screen ---------- */
function fitStory(){
  const b = $('#sbody'); if(!b) return;
  if(innerWidth <= 860){ b.style.fontSize = ''; return; }
  if(!b.offsetParent) return;
  let fs = 16; b.style.fontSize = fs + 'px';
  while(fs > 8 && b.scrollWidth > b.clientWidth + 2){ fs -= 0.25; b.style.fontSize = fs + 'px'; }
}
window.addEventListener('resize', fitStory);
window.addEventListener('hashchange', () => setTimeout(fitStory, 50));
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fitStory);
setTimeout(fitStory, 300); setTimeout(fitStory, 1200);
