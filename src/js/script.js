// Marca link ativo na nav
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('nav ul li a');
  const path = window.location.pathname;

  links.forEach(function (link) {
    if (link.getAttribute('href') && path.endsWith(link.getAttribute('href').replace('../', '').replace('./', ''))) {
      link.classList.add('ativo');
    }
  });

  // Formulário de contato
  const form = document.getElementById('form-contato');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      form.reset();
    });
  }
});
