    // Mostra o formulário só quando clicar no botão inscreva-se
    document.getElementById("btn-inscreva").addEventListener("click", function() {
      document.getElementById("form-section").style.display = "block";
      document.getElementById("form-section").scrollIntoView({ behavior: 'smooth' });
    });
    function acessar() {
        window.location.href='https://venhaparaunicesumar.com.br/graduacao'
    }
    document.getElementById("form-enem").addEventListener("submit", function(e) {
  e.preventDefault();

  const dados = {
    nome: document.getElementById("nome").value,
    cpf: document.getElementById("cpf").value,
    email: document.getElementById("email").value,
    telefone: document.getElementById("telefone").value
  };

  fetch("https://script.google.com/macros/s/AKfycbwTBfpdKJb5GB0JVOggYa_iw0VSxqzDKsw5AQZJNhkLGTu1sp2wK4L475ze_1Rvoldjcw/exec", {
    method: "POST",
    body: JSON.stringify(dados)
  })
  .then(res => res.json())
  .then (resposta => {
    if (resposta.success) {
        alert("✅ Dados enviados com sucesso!");
      document.getElementById("form-enem").reset();
      window.location.href = "https://cursoenemgratuito.com.br/unicesumar/";
    }
    else {
        alert("❌ Ocorreu um erro: " + resposta.message);
    }
  })
  .catch(err => {
    alert("❌ Erro ao enviar os dados.");
    console.error(err);
  });
});