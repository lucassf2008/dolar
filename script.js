fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL')
  .then(resposta => resposta.json())
  .then(economia => {
    console.log(economia)
    document.getElementById("valorDolar").innerHTML = economia.USDBRL.bid
    document.getElementById("maiorValor").innerHTML = economia.USDBRL.high
    document.getElementById("menorValor").innerHTML = economia.USDBRL.low
  })