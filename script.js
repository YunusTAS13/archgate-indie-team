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

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const slider = document.querySelector('.alpha-slider');
if (slider) {
  const slides = [...slider.querySelectorAll('.alpha-slide')];
  const dots = [...slider.querySelectorAll('.slider-dot')];
  let currentSlide = 0;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === currentSlide));
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentSlide;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', String(active));
    });
  };

  slider.querySelector('.prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
  slider.querySelector('.next')?.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showSlide(currentSlide - 1);
    if (event.key === 'ArrowRight') showSlide(currentSlide + 1);
  });
}

// İmlecin gerçekten geçtiği yolu kaydeder; hareket bitince çizgi yavaşça silinir.
if (!window.matchMedia('(pointer: coarse)').matches) {
  const canvas = document.createElement('canvas');
  canvas.className = 'cursor-trail-canvas';
  document.body.appendChild(canvas);
  const context = canvas.getContext('2d');
  const trail = [];
  const maxAge = 1600;
  let lastPoint = null;

  const resizeCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('pointermove', (event) => {
    const point = { x: event.clientX, y: event.clientY, time: performance.now() };
    if (!lastPoint || Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) > 2) {
      trail.push(point);
      lastPoint = point;
    }
  });

  const drawTrail = (now) => {
    context.clearRect(0, 0, innerWidth, innerHeight);
    while (trail.length && now - trail[0].time > maxAge) trail.shift();
    for (let index = 1; index < trail.length; index += 1) {
      const previous = trail[index - 1];
      const current = trail[index];
      const age = (now - ((previous.time + current.time) / 2)) / maxAge;
      const opacity = Math.max(0, 1 - age) * 0.48;
      context.beginPath();
      context.moveTo(previous.x, previous.y);
      context.lineTo(current.x, current.y);
      context.lineCap = 'round';
      context.strokeStyle = `rgba(255,255,255,${opacity})`;
      context.lineWidth = 1.1 + Math.max(0, 1 - age) * 1.4;
      context.stroke();
    }
    requestAnimationFrame(drawTrail);
  };
  requestAnimationFrame(drawTrail);
}
