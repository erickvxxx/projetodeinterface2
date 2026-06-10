document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.querySelector('form').style.display = 'none';
  document.querySelector('#mensagem-sucesso').style.display = 'block';
});