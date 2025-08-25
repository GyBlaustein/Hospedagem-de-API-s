function buscarDolar() {
    fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL")
      .then(res => res.json())
      .then(data => {
        const dolar = data.USDBRL;
        document.getElementById("resultado").innerHTML = `
          <p><b>Dólar Atual:</b> R$ ${parseFloat(dolar.bid).toFixed(2)}</p>
          <p><b>Maior do dia:</b> R$ ${parseFloat(dolar.high).toFixed(2)}</p>
          <p><b>Menor do dia:</b> R$ ${parseFloat(dolar.low).toFixed(2)}</p>
        `;
      })
      .catch(() => document.getElementById("resultado").innerHTML = "Erro ao buscar dados!");
  }