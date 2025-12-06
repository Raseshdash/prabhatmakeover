// Initialize dynamic bits
document.getElementById('year').innerText = new Date().getFullYear();

// Swiper hero
const swiper = new Swiper('.mySwiper', {
  loop: true,
  pagination: { el: '.swiper-pagination', clickable: true },
  autoplay: { delay: 4500, disableOnInteraction: false },
  effect: 'slide'
});

// GLightbox
const lightbox = GLightbox({ selector: '.glightbox' });

// AOS
AOS.init({ once: true, duration: 700, easing: 'ease-out-quart' });

// Smooth scroll for nav links
document.querySelectorAll('a.nav-link').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const id = a.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior:'smooth', block:'start' });
  });
});

// CONTACT FORM -> Web3Forms
// Get an access key from https://web3forms.com and replace placeholder in HTML
document.getElementById('contactForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const result = document.getElementById('contactResult');
  result.innerHTML = 'Sending...';

  const form = e.target;
  const formData = new FormData(form);

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });
    const json = await res.json();
    if(json.success){
      result.innerHTML = '<div class="alert alert-success">Message sent. We will contact you shortly.</div>';
      form.reset();
    } else {
      result.innerHTML = '<div class="alert alert-danger">Failed to send. Please try again later.</div>';
      console.error(json);
    }
  } catch(err){
    result.innerHTML = '<div class="alert alert-danger">Network error. Try again later.</div>';
    console.error(err);
  }
});
