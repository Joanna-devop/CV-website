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

// 3. HUD TEXT REVEAL WITH TYPING EFFECT
const hud = document.querySelector('.hud');
const typingContainer = document.getElementById('typing-text-container');
const displayDuration = 4500; // 4.5 seconds for display + typing time
const motto = "INITIATING CREATIVE PROTOCOL.\nEXECUTING WITH PRECISION."; // ⬅️ YOUR MOTTO HERE! Use \n for a line break.
const typingSpeed = 50; // Milliseconds per character (50ms is fast, adjust as needed)

let typeInterval; // Variable to hold the typing interval reference

function typeWriterEffect(text) {
    let charIndex = 0;
    typingContainer.textContent = ''; // Clear previous content
    
    // Use a <span class="cursor">_</span> or similar if you want a blinking cursor effect!

    typeInterval = setInterval(() => {
        if (charIndex < text.length) {
            let char = text.charAt(charIndex);
            // Handle line breaks by replacing \n with <br>
            if (char === '\n') {
                typingContainer.innerHTML += '<br>';
            } else {
                typingContainer.textContent += char;
            }
            charIndex++;
        } else {
            clearInterval(typeInterval); // Stop the typing loop
        }
    }, typingSpeed);
}


if (hud) {
    hud.addEventListener('click', () => {
        // Only run if not already active or mid-typing
        if (!hud.classList.contains('text-active')) {
            // 1. Activate the HUD state (fades out avatar)
            hud.classList.add('text-active');
            typingContainer.style.opacity = '1'; // Make the text container visible
            
            // 2. Start the typing animation
            typeWriterEffect(motto);
            
            // 3. Set a timer to deactivate and hide the text
            setTimeout(() => {
                hud.classList.remove('text-active');
                typingContainer.style.opacity = '0'; // Hide the text container immediately
                clearInterval(typeInterval); // Ensure typing stops if still running
            }, displayDuration);
        }
    });
}