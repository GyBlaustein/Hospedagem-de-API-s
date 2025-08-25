function buscarClima() {
    const cidade = document.getElementById("cidade").value;
    const apiKey = "64ed82577ced7f69cb1687f0ce536131"; // sua chave
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&lang=pt_br&appid=${apiKey}`)
      .then(res => res.json())
      .then(dados => {
        if (dados.cod === "404") {
          document.getElementById("resultado").innerHTML = "Cidade não encontrada!";
        } else {
          document.getElementById("resultado").innerHTML = `
            <p><b>Cidade:</b> ${dados.name}</p>
            <p><b>Temperatura:</b> ${dados.main.temp}°C</p>
            <p><b>Clima:</b> ${dados.weather[0].description}</p>
            <p><b>Umidade:</b> ${dados.main.humidity}%</p>
          `;
        }
      })
      .catch(() => document.getElementById("resultado").innerHTML = "Erro ao buscar clima!");
  }
  