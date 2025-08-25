function buscarCEP() {
    const cep = document.getElementById("cep").value;
    fetch(`http://viacep.com.br/ws/${cep}/json/`)
      .then(res => res.json())
      .then(dados => {
        if (dados.erro) {
          document.getElementById("resultado").innerHTML = "CEP não encontrado!";
        } else {
          document.getElementById("resultado").innerHTML = `
            <p><b>Logradouro:</b> ${dados.logradouro}</p>
            <p><b>Bairro:</b> ${dados.bairro}</p>
            <p><b>Cidade:</b> ${dados.localidade}</p>
            <p><b>Estado:</b> ${dados.uf}</p>
          `;
        }
      })
      .catch(() => document.getElementById("resultado").innerHTML = "Erro na consulta!");
  }