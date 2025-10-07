// reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); });
},{ threshold:.2 });
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// card glow target follows mouse
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('pointermove', e=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width*100;
    const y = (e.clientY - r.top)/r.height*100;
    card.style.setProperty('--mx', x+'%');
    card.style.setProperty('--my', y+'%');
  });
});

// optional: smooth scroll for in-page nav (uncomment if desired)
// document.documentElement.style.scrollBehavior = 'smooth';

const qc = document.getElementById('quickContact');
if (qc) {
  qc.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('qc-email').value.trim();
    const msg   = document.getElementById('qc-msg').value.trim();

    const subject = `Website contact from ${email || 'visitor'}`;
    const body = `${msg}\n\nFrom: ${email}`;

    window.location.href =
      `mailto:joanna.webdeveloper@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
