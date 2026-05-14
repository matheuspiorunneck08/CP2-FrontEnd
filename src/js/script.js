document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('nav ul li a');
  const path = window.location.pathname;

  links.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && path.endsWith(href.replace('../', '').replace('./', ''))) {
      link.classList.add('ativo');
    }
  });

  const form = document.getElementById('form-contato');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const descricao = document.getElementById('descricao').value.trim();

      if (!nome || !email || !descricao) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      form.reset();
    });
  }
});
