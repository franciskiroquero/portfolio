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
function renderSchools(){
  $('#schools').innerHTML = '<h4>My schools</h4><ol>' + SCHOOLS.map((s, i) =>
    `<li><button class="sch" data-sch="${i}"><span class="slogo">${thumb('s' + (i + 1), 'lg', s.short)}</span><div><small>${s.level}</small><b>${s.name}</b><span>${s.years}</span>${s.note ? `<em>${s.note}</em>` : ''}</div></button></li>`
  ).join('') + '</ol>';
}
function card(a, k){
  const ph = a.photos || [];
  const media = a.inProgress
    ? `<div class="prog">${thumb('s4', 'plogo', 'UC')}<span class="pdot"></span><b>In progress</b></div>`
    : ph.length ? `<div class="mos${ph.length < 2 ? ' one' : ''}${a.layout === 'top' ? ' top' : ''}" style="--n:${Math.max(ph.length - 1, 1)}">
        ${ph.map((p, j) => `<button class="tile${p.video ? ' vid' : ''}" data-lb="${k}:${j}" aria-label="${p.cap || 'Photo'}"><img src="${p.src}" alt="${p.cap || ''}" loading="lazy" draggable="false"></button>`).join('')}
      </div>` : '';
  return `<article class="acard${a.mini ? ' mini' : ''}${ph.length < 2 && !a.mini && !a.inProgress ? ' solo' : ''}${ph.length >= 4 ? ' tall' : ''}${a.inProgress ? ' ip' : ''}">
    ${media}
    <div class="fbody">
      <h3>${a.title}</h3>
      <div class="fmeta"><span class="badge${a.inProgress ? ' live' : ''}">${a.badge}</span><span class="date">${a.date}</span></div>
      <p class="desc">${a.desc}</p>
      ${a.tags ? `<div class="tags">${a.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
      ${a.stats ? `<div class="astats">${a.stats.map(x => `<div><b>${x.n}</b><span>${x.l}</span></div>`).join('')}</div>` : ''}
      ${(a.files || []).map(f => `<a class="fbtn" href="${f.src}" target="_blank" rel="noopener">${f.label}</a>`).join('')}
      ${a.team ? `<div class="team"><h5>${a.teamLabel || 'Team'}</h5><div>${a.team.map(n => `<span>${n}</span>`).join('')}</div></div>` : ''}
    </div>
  </article>`;
}
function renderFeats(){
  $('#feats').innerHTML = SCHOOLS.map((s, i) => {
    const list = ACHIEVEMENTS.map((a, k) => ({ a, k })).filter(x => x.a.school === i);
    /* group consecutive cards that share a heading */
    const groups = [];
    list.forEach(x => {
      const g = groups[groups.length - 1];
      if(g && g.name === (x.a.group || '') && g.mini === !!x.a.mini) g.items.push(x);
      else groups.push({ name: x.a.group || '', mini: !!x.a.mini, items: [x] });
    });
    return `<section class="ssec" id="sch-${i}" data-i="${i}">
      <header class="shead">
        <span class="slogo big">${thumb('s' + (i + 1), 'lg', s.short)}</span>
        <div class="stitle"><small>${s.level} · ${s.years}</small><h3>${s.name}</h3><p>${s.blurb || ''}</p></div>
        <div class="pills">${(s.honors || []).map(h => `<b>${h}</b>`).join('')}</div>
      </header>
      <div class="atl">
        ${groups.map(g => `${g.name ? `<h5 class="gname">${g.name}</h5>` : ''}<div class="agroup${g.mini ? ' minis' : ''}">${g.items.map(x => card(x.a, x.k)).join('')}</div>`).join('')}
      </div>
    </section>`;
  }).join('');
}
renderSchools(); renderFeats();

const feats = $('#feats');
function setActive(i){
  document.querySelectorAll('.sch').forEach((b, j) => b.classList.toggle('star', j === i));
}
function spy(){
  const secs = [...document.querySelectorAll('.ssec')];
  const top = feats.getBoundingClientRect().top;
  let on = 0;
  secs.forEach((s, i) => { if(s.getBoundingClientRect().top - top <= feats.clientHeight * 0.5) on = i; });
  if(feats.scrollTop + feats.clientHeight >= feats.scrollHeight - 4) on = secs.length - 1;
  setActive(on);
}
feats.addEventListener('scroll', spy, { passive: true });
$('#schools').addEventListener('click', e => {
  const b = e.target.closest('[data-sch]'); if(!b) return;
  const sec = document.getElementById('sch-' + b.dataset.sch);
  setActive(+b.dataset.sch);
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
setActive(0);

/* ---------- family page ---------- */
$('#famtree').insertAdjacentHTML('beforeend', FAMILY.map((f, i) =>
  `<button class="card fam" data-fam="${i}">${thumb('f' + (i + 1), 'av lg', initials(f.name))}<span class="ft"><span class="pill">${f.role}</span><h3>${f.name}</h3><p>${f.sub}</p><em>View more</em></span></button>`
).join(''));

const modal = $('#modal'), mphoto = $('#mphoto'), mimg = $('img', mphoto);
function openFamily(i){
  const f = FAMILY[i], src = PHOTOS['f' + (i + 1)];
  mimg.src = src || ''; mphoto.classList.toggle('has', !!src);
  $('#mtag').textContent = f.role; $('#mtitle').textContent = f.name;
  $('#msub').textContent = f.sub; $('#mdesc').textContent = f.desc;
  $('#mtags').innerHTML = (f.tags || []).map(t => `<span>${t}</span>`).join('');
  modal.classList.add('open');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-fam]'); if(b) openFamily(+b.dataset.fam); });
$('#mx').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if(e.target === modal) modal.classList.remove('open'); });

/* ---------- lightbox: photos and video, with previous / next ---------- */
const lb = $('#lb'), lbbody = $('#lbbody');
let lbList = [], lbIdx = 0;
function lbShow(){
  const it = lbList[lbIdx];
  lbbody.innerHTML = it.video
    ? `<video src="${it.video}" poster="${it.src}" controls autoplay playsinline></video>`
    : `<img src="${it.src}" alt="${it.cap || ''}" draggable="false">`;
  $('#lbcap').textContent = it.cap || '';
  $('#lbp').hidden = $('#lbn').hidden = lbList.length < 2;
}
const lbMove = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
const lbClose = () => { lb.classList.remove('open'); lbbody.innerHTML = ''; };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-lb]'); if(!t) return;
  const [k, j] = t.dataset.lb.split(':').map(Number);
  lbList = ACHIEVEMENTS[k].photos; lbIdx = j;
  const it = lbList[j];
  if(it.video && /^https?:/.test(it.video)) return window.open(it.video, '_blank', 'noopener');
  lbShow(); lb.classList.add('open');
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
