// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// ===== Header shadow on scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) header.style.boxShadow = '0 4px 20px rgba(2, 62, 138, 0.12)';
  else header.style.boxShadow = '0 2px 8px rgba(2, 62, 138, 0.08)';
});

// ===== Reviews Data =====
const reviews = [
  { name: 'Rachel Payne', tag: 'Local Guide · 115 reviews', text: "Cannot say enough about Guy. We were at a loss looking for a pool person and he has come and done an amazing job. He's restored our faith in the pool people again." },
  { name: 'Nicole Lehman-Donadio', tag: 'Verified Google Review', text: "Guy is the very best in the business. Not only is he knowledgeable, but he's efficient, responsive, kind, and shows integrity. We initially hired him to remove an unbelievable amount of calcium from the tiles — the job he did was incredible." },
  { name: 'Leor C', tag: 'Verified Google Review', text: "I can't say enough great things about Guy and his pool service company! From day one, they've been reliable, professional, and extremely knowledgeable. My pool has never looked better — crystal clear, perfectly balanced, and always ready to swim." },
  { name: 'Moshe Levi', tag: 'Verified Google Review', text: "We love The Right Guy. With our old pool company our pool was a mess — green, dirty, and they always said 'you have a hard pool.' Now our pool is always crystal clear. No algae, ever." },
  { name: 'David Lopez', tag: 'Verified Google Review', text: "Guy is the man. My pool was in desperate need of maintenance and he definitely delivered. Great prices and services. Drained, bead blasted, replaced my filters, new vacuum, acid washed, and refilled my pool for opening this season." },
  { name: 'Mrs. R', tag: 'Local Guide', text: "Guy is the best! He always lets us know when he is on the way and does a great job cleaning our pool. He cleans the filters, performs any other pool repairs or maintenance we may need, and always sends a pic after servicing our pool." },
  { name: 'ST S', tag: 'Local Guide · 89 reviews', text: "Love love love love this company! Great service! Clean pool! Consistent schedule! Extremely knowledgeable and detail oriented!" },
  { name: 'N Maimon', tag: 'Verified Google Review', text: "We really like Guy! He is so thorough — he checked my water and gave me so much information about pool maintenance. My pool has never looked cleaner. I get weekly text messages letting me know he's on his way. So professional." },
  { name: 'Gaming with Nathan and Chance', tag: 'Verified Google Review', text: "Love this Guy!!! My kids never complain about their eyes burning when they swim under water. He always gets the chemicals just perfect for crystal clear water and less irritation than anyone I've used in the past!" },
  { name: 'Buddy Ramsey', tag: 'Local Guide', text: "The Right Guy Pool Service is top notch! Their customer service is second to none — always friendly, professional, and reliable. My pool has never looked better; the water is crystal clear week after week." },
  { name: 'Aden Hamatian', tag: 'Verified Google Review', text: "Reliable, professional and always does an amazing job. My pool has never looked better. Thank you Guy 🙏" },
  { name: 'Light Up Vegas', tag: 'Verified Google Review', text: "I just wanted to share how incredibly happy I am with this pool service! Guy is so helpful. I texted him and immediately he responded back. He is very thorough and I can really tell how much he actually cares about his work." }
];

const grid = document.getElementById('reviewsGrid');
grid.innerHTML = reviews.map(r => `
  <article class="review-card">
    <div class="review-stars">⭐⭐⭐⭐⭐</div>
    <p class="review-text">"${r.text}"</p>
    <div class="review-meta">
      <span class="review-name">${r.name}</span>
      <span class="review-source">${r.tag}</span>
    </div>
  </article>
`).join('');

// ===== Service card buttons pre-fill form =====
document.querySelectorAll('[data-service]').forEach(btn => {
  btn.addEventListener('click', () => {
    const service = btn.getAttribute('data-service');
    const select = document.getElementById('serviceSelect');
    if (select) {
      [...select.options].forEach(opt => { if (opt.value === service) select.value = service; });
    }
  });
});

// ===== Contact Form =====
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  // Simple validation
  if (!data.name || !data.phone || !data.email || !data.address || !data.service) {
    alert('Please fill in all required fields.');
    return;
  }

  // In production, send to your backend / Formspree / Netlify Forms / Resend / etc.
  // For now, we open a pre-filled email to Guy as a fallback.
  const subject = encodeURIComponent(`New Pool Quote Request — ${data.service}`);
  const body = encodeURIComponent(
    `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nAddress: ${data.address}\nService Needed: ${data.service}\n\nMessage:\n${data.message || '(none)'}`
  );
  window.location.href = `mailto:guy@therightguypools.com?subject=${subject}&body=${body}`;

  success.classList.add('show');
  form.reset();
  setTimeout(() => success.classList.remove('show'), 6000);
});

// ===== Fade in on scroll =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-up');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .review-card, .trust-card, .about-image, .about-content').forEach(el => {
  observer.observe(el);
});
