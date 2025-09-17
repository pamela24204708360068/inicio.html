function validarFormulario() {
  var senha = document.getElementById('senha').value;
  var email = document.getElementById('email').value;

  // Validação de senha
  if (senha.length < 8) {
    alert("A senha deve ter pelo menos 8 caracteres.");
    return false;
  }

 // Validação simples de e-mail
  if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
    alert("Por favor, insira um e-mail válido.");
    return false;
  }

  // Se tudo estiver correto, mostrar mensagem de sucesso
  alert("Cadastro realizado com sucesso!");

  // Se tudo estiver correto
  document.getElementById('mensagem-resultado').innerHTML = "Cadastro realizado com sucesso!";
  return false;
}
