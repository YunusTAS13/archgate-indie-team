const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const teamGrid = document.querySelector('.team-grid');
teamGrid?.insertAdjacentHTML('beforeend', `
  <article class="member reveal">
    <div class="member-image profile-image"><img src="assets/yusuf-tas.png" alt="Yusuf Taş" /></div>
    <div class="member-text">
      <span class="number">05 / 05</span>
      <h3>Yusuf Taş</h3>
      <p>Ses Yönetmeni · Tasarım</p>
      <a class="profile" href="https://www.tiktok.com/@yusufmorgan1863" target="_blank" rel="noreferrer">TikTok profili ↗</a>
    </div>
  </article>
`);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  if (glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

const slider = document.querySelector('.alpha-slider');
if (slider) {
  const slides = [...slider.querySelectorAll('.alpha-slide')];
  const dots = [...slider.querySelectorAll('.slider-dot')];
  let currentSlide = 0;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === currentSlide));
    dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === currentSlide));
  };

  slider.querySelector('.prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
  slider.querySelector('.next')?.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
}
