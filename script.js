// Easy to customise: change the date and the two names.
const CONFIG = {
  groom: 'العريس',
  bride: 'العروسة',
  // Placeholder target date for the countdown demo (about 90 days after the visitor opens the page)
  daysAhead: 90
};

document.getElementById('groom').textContent = CONFIG.groom;
document.getElementById('bride').textContent = CONFIG.bride;

const target = new Date(); target.setDate(target.getDate() + CONFIG.daysAhead); target.setHours(19,0,0,0);
const pad = n => String(n).padStart(2,'0');
function tick(){
  const d = Math.max(0, target - new Date());
  document.getElementById('cd-d').textContent = pad(Math.floor(d/864e5));
  document.getElementById('cd-h').textContent = pad(Math.floor(d%864e5/36e5));
  document.getElementById('cd-m').textContent = pad(Math.floor(d%36e5/6e4));
  document.getElementById('cd-s').textContent = pad(Math.floor(d%6e4/1e3));
}
tick(); setInterval(tick,1000);

// Envelope
const env = document.getElementById('envelope'), intro = document.getElementById('intro');
env.addEventListener('click', () => {
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  setTimeout(() => {
    intro.classList.add('gone'); document.body.classList.remove('locked');
    document.getElementById('nav').classList.add('show'); revealNow();
  }, 1700);
});

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i) => { el.style.transitionDelay = (el.closest('.hero') ? i*0.12 : 0)+'s'; io.observe(el); });
function revealNow(){ document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in')); }

// Gold sparks
const cv = document.getElementById('sparks'), cx = cv.getContext('2d'); let W,H,ps=[];
function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener('resize', size); size();
for (let i=0;i<18;i++) ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.1,a:Math.random()*Math.PI*2});
(function loop(){
  cx.clearRect(0,0,W,H);
  for (const p of ps){
    p.y -= p.v; p.a += .02; if (p.y < -5){ p.y = H+5; p.x = Math.random()*W; }
    cx.globalAlpha = .35 + Math.sin(p.a)*.3; cx.fillStyle = '#e8d3a1';
    cx.beginPath(); cx.arc(p.x + Math.sin(p.a)*8, p.y, p.r, 0, 7); cx.fill();
  }
  requestAnimationFrame(loop);
})();

// Demo RSVP form: validates, shows a message, sends nothing
document.getElementById('rsvpForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = document.getElementById('fName').value.trim(), note = document.getElementById('formNote');
  if (!n){ note.textContent = 'من فضلك اكتب اسمك'; note.className = 'note err'; return; }
  const yes = document.querySelector('input[name=att]:checked').value === 'yes';
  note.className = 'note';
  note.textContent = yes ? 'شكراً ' + n + '، تم تسجيل حضورك (نموذج تجريبي)' : 'شكراً ' + n + '، وصلتنا رسالتك (نموذج تجريبي)';
  e.target.reset();
});

// Falling petals
for (let i=0;i<14;i++){
  const p=document.createElement('i'); p.className='petal';
  p.style.left=Math.random()*100+'vw'; p.style.setProperty('--dx',(Math.random()*160-80)+'px');
  p.style.animationDuration=(10+Math.random()*10)+'s'; p.style.animationDelay=(-Math.random()*14)+'s';
  p.style.transform='scale('+(.6+Math.random()*.8)+')'; document.body.appendChild(p);
}
