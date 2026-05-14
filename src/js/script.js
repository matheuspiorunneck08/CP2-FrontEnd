// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('aberto');
  const spans = navToggle.querySelectorAll('span');
  navToggle.classList.toggle('ativo');
  if (navToggle.classList.contains('ativo')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Fechar menu ao clicar em link
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('aberto');
    navToggle?.classList.remove('ativo');
    if (navToggle) {
      navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
});

// Marcar link ativo
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href && (href.includes(currentPage) || (currentPage === 'index.html' && href === '../index.html') || (currentPage === '' && href.includes('index')))) {
    link.classList.add('active');
  }
});

// ===== HERO PARTICLES =====
const particlesContainer = document.querySelector('.hero-particles');
if (particlesContainer) {
  for (let i = 0; i < 20; i++) {
    const span = document.createElement('span');
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDelay = Math.random() * 8 + 's';
    span.style.animationDuration = (6 + Math.random() * 6) + 's';
    span.style.width = span.style.height = (2 + Math.random() * 4) + 'px';
    particlesContainer.appendChild(span);
  }
}

// ===== REVEAL ANIMATION =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== CONTADOR ANIMADO =====
function animarContador(el, alvo, sufixo = '') {
  const duracao = 2000;
  const inicio = performance.now();
  const animar = (agora) => {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const valor = Math.floor(progresso * alvo);
    el.textContent = valor + sufixo;
    if (progresso < 1) requestAnimationFrame(animar);
    else el.textContent = alvo + sufixo;
  };
  requestAnimationFrame(animar);
}

const contadorObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const alvo = parseInt(el.dataset.alvo);
      const sufixo = el.dataset.sufixo || '';
      animarContador(el, alvo, sufixo);
      contadorObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.numero-valor[data-alvo]').forEach(el => contadorObserver.observe(el));

// ===== FILTRO PORTFOLIO =====
const btnsFiltro = document.querySelectorAll('.btn-filtro');
const cards = document.querySelectorAll('.portfolio-card');

btnsFiltro.forEach(btn => {
  btn.addEventListener('click', () => {
    btnsFiltro.forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');

    const filtro = btn.dataset.filtro;
    cards.forEach(card => {
      if (filtro === 'todos' || card.dataset.categoria === filtro) {
        card.classList.add('visivel');
      } else {
        card.classList.remove('visivel');
      }
    });
  });
});

// Mostrar todos por padrão
cards.forEach(card => card.classList.add('visivel'));

// ===== FORMULARIO CONTATO =====
const form = document.querySelector('.form-contato');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.querySelector('.form-status');
  const btn = form.querySelector('button[type="submit"]');

  btn.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    status?.classList.remove('erro');
    status?.classList.add('sucesso');
    if (status) status.textContent = '✓ Mensagem enviada! Entraremos em contato em breve.';
    btn.textContent = 'Enviar Mensagem';
    btn.disabled = false;
    form.reset();

    setTimeout(() => {
      if (status) {
        status.style.opacity = '0';
        setTimeout(() => {
          status.classList.remove('sucesso');
          status.style.opacity = '';
        }, 500);
      }
    }, 4000);
  }, 1500);
});

// ===== SMOOTH SCROLL para ancora =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const alvo = document.querySelector(anchor.getAttribute('href'));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
