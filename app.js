const whatsappBaseUrl = 'https://wa.me/5500000000000';
const whatsappMessage = 'Oi, Ana Ju! Quero agendar um horario para fazer minhas unhas.';
const whatsappUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`;

const services = [
  {
    icon: 'gem',
    title: 'Alongamento',
    description: 'Comprimento lindo, formato delicado e acabamento bem cuidado para valorizar suas maos.',
    detail: 'Para se sentir maravilhosa'
  },
  {
    icon: 'sparkles',
    title: 'Esmaltacao em gel',
    description: 'Brilho fofo, cor bonita e resultado duradouro para sua semana ficar mais charmosa.',
    detail: 'Brilhinho que dura'
  },
  {
    icon: 'palette',
    title: 'Nail art',
    description: 'Coracoes, brilhinhos, francesinha delicada e detalhes feitos para combinar com voce.',
    detail: 'Do seu jeitinho'
  },
  {
    icon: 'refresh-cw',
    title: 'Manutencao',
    description: 'Aquele cuidado para renovar a cor, ajustar o formato e deixar tudo lindo de novo.',
    detail: 'Momento de mimo'
  }
];

const portfolio = [
  {
    title: 'Rosa fofo',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=82'
  },
  {
    title: 'Delicadinha',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=82'
  },
  {
    title: 'Brilhinho',
    image: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=82'
  },
  {
    title: 'Francesinha',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=82'
  },
  {
    title: 'Natural linda',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=82'
  },
  {
    title: 'Glow suave',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=82'
  }
];

const testimonials = [
  {
    quote: 'Levei uma referencia e ela deixou do meu jeitinho. A unha ficou delicada, limpinha e muito linda.',
    author: 'Cliente Ana Ju'
  },
  {
    quote: 'Gostei porque ela olha formato, cor e detalhe com calma. Sai me sentindo super cuidada.',
    author: 'Cliente fixa'
  },
  {
    quote: 'O acabamento ficou uma fofura. Ja sai pensando na proxima corzinha.',
    author: 'Cliente local'
  }
];

const servicesGrid = document.querySelector('#services-grid');
const portfolioGrid = document.querySelector('#portfolio-grid');
const testimonialsGrid = document.querySelector('#testimonials-grid');
const menuButton = document.querySelector('#menu-button');
const mobileMenu = document.querySelector('#mobile-menu');
const year = document.querySelector('#year');
const bookingForm = document.querySelector('.booking-panel');

function renderServices() {
  if (!servicesGrid) return;

  servicesGrid.innerHTML = services.map((service) => `
    <article class="service-card reveal">
      <i data-lucide="${service.icon}"></i>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <strong>${service.detail}</strong>
    </article>
  `).join('');
}

function renderPortfolio() {
  if (!portfolioGrid) return;

  portfolioGrid.innerHTML = portfolio.map((item) => `
    <a class="portfolio-card reveal" href="https://www.instagram.com/anaju__nailsdesigner/" target="_blank" rel="noopener noreferrer">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <span>${item.title}</span>
    </a>
  `).join('');
}

function renderTestimonials() {
  if (!testimonialsGrid) return;

  testimonialsGrid.innerHTML = testimonials.map((testimonial) => `
    <article class="testimonial-card reveal">
      <i data-lucide="quote" class="mb-4 h-7 w-7 text-hot"></i>
      <p>${testimonial.quote}</p>
      <strong>${testimonial.author}</strong>
    </article>
  `).join('');
}

function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, counterObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1200;
      const start = performance.now();

      const update = (timestamp) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        counter.textContent = `${value.toLocaleString('pt-BR')}+`;

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
      counterObserver.unobserve(counter);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => observer.observe(counter));
}

function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

function setupMenu() {
  menuButton?.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupBookingForm() {
  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = formData.get('nome') || 'cliente';
    const service = formData.get('servico') || 'servico';
    const period = formData.get('periodo') || 'um horario disponivel';
    const message = `Oi, Ana Ju! Meu nome e ${name}. Quero agendar ${service} para ${period}.`;

    window.open(`${whatsappBaseUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

function updateWhatsappLinks() {
  document.querySelectorAll('a[href*="wa.me/5500000000000"]').forEach((link) => {
    link.setAttribute('href', whatsappUrl);
  });
}

renderServices();
renderPortfolio();
renderTestimonials();
setupMenu();
setupBookingForm();
updateWhatsappLinks();
animateCounters();
revealOnScroll();

if (year) {
  year.textContent = new Date().getFullYear();
}

window.addEventListener('load', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
