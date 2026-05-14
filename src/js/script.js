// ===== TOOLTIP HOVER NOS CARDS =====
document.querySelectorAll('.card, .portfolio-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.cursor = 'pointer';
  });
});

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
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function marcarErro(input, msg) {
  input.style.borderColor = '#e74c3c';
  let err = input.parentElement.querySelector('.campo-erro');
  if (!err) {
    err = document.createElement('span');
    err.className = 'campo-erro';
    err.style.cssText = 'color:#e74c3c;font-size:0.78rem;margin-top:0.3rem;display:block;';
    input.parentElement.appendChild(err);
  }
  err.textContent = msg;
}

function limparErro(input) {
  input.style.borderColor = '';
  const err = input.parentElement.querySelector('.campo-erro');
  if (err) err.remove();
}

const form = document.querySelector('.form-contato');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.querySelector('.form-status');
  const btn = form.querySelector('button[type="submit"]');

  const nome = form.querySelector('#nome');
  const email = form.querySelector('#email');
  const mensagem = form.querySelector('#mensagem');
  let valido = true;

  if (nome && nome.value.trim().length < 3) {
    marcarErro(nome, 'Nome deve ter ao menos 3 caracteres.');
    valido = false;
  } else if (nome) limparErro(nome);

  if (email && !validarEmail(email.value.trim())) {
    marcarErro(email, 'E-mail inválido.');
    valido = false;
  } else if (email) limparErro(email);

  if (mensagem && mensagem.value.trim().length < 10) {
    marcarErro(mensagem, 'Descreva sua mensagem (mínimo 10 caracteres).');
    valido = false;
  } else if (mensagem) limparErro(mensagem);

  if (!valido) return;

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

// ===== BARRA DE PROGRESSO DE SCROLL =====
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
progressBar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#c0392b,#d4af37);z-index:9999;width:0%;transition:width 0.1s linear;';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
});

// ===== BOTÃO VOLTAR AO TOPO =====
const btnTopo = document.createElement('button');
btnTopo.innerHTML = '↑';
btnTopo.setAttribute('aria-label', 'Voltar ao topo');
btnTopo.style.cssText = 'position:fixed;bottom:2rem;right:2rem;width:46px;height:46px;background:#c0392b;color:#fff;border:none;border-radius:50%;font-size:1.3rem;cursor:pointer;z-index:999;opacity:0;transform:translateY(20px);transition:all 0.3s ease;';
document.body.appendChild(btnTopo);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    btnTopo.style.opacity = '1';
    btnTopo.style.transform = 'translateY(0)';
  } else {
    btnTopo.style.opacity = '0';
    btnTopo.style.transform = 'translateY(20px)';
  }
});

btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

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

// ===== LAZY LOADING DE IMAGENS =====
if ('IntersectionObserver' in window) {
  const lazyImgs = document.querySelectorAll('img[data-src]');
  const imgObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImgs.forEach(img => imgObserver.observe(img));
}

// ===== FEEDBACK VISUAL NO HOVER DOS BOTOES =====
document.querySelectorAll('.btn-primario, .btn-secundario, .btn-card').forEach(btn => {
  btn.addEventListener('mousedown', () => btn.style.transform = 'scale(0.97)');
  btn.addEventListener('mouseup', () => btn.style.transform = '');
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});
