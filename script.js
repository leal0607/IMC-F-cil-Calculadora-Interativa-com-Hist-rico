document.addEventListener("DOMContentLoaded", () => {
  const pesoInput = document.getElementById("peso");
  const alturaInput = document.getElementById("altura");
  const calcularBtn = document.getElementById("calcular");
  const resultadoDiv = document.getElementById("resultado");
  const historicoList = document.getElementById("historico");
  const limparBtn = document.getElementById("limpar");

  // Função para calcular IMC aceitando altura em cm ou m
  function calcularIMC(peso, alturaInput) {
    let alturaM;

    if (alturaInput > 10) {
      // Considera cm e converte para metros
      alturaM = alturaInput / 100;
    } else {
      // Já está em metros
      alturaM = alturaInput;
    }

    return peso / (alturaM * alturaM);
  }

  // Função para classificar o IMC
  function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade grau I";
    if (imc < 40) return "Obesidade grau II";
    return "Obesidade grau III (mórbida)";
  }

  // Salvar histórico no localStorage
  function salvarHistorico(item) {
    const historico = JSON.parse(localStorage.getItem("historicoIMC")) || [];
    historico.unshift(item);
    localStorage.setItem("historicoIMC", JSON.stringify(historico));
  }

  // Carregar histórico do localStorage e mostrar na tela
  function carregarHistorico() {
    historicoList.innerHTML = "";
    const historico = JSON.parse(localStorage.getItem("historicoIMC")) || [];

    if (historico.length === 0) {
      historicoList.innerHTML = "<li>Sem histórico.</li>";
      return;
    }

    historico.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.data} — Peso: ${item.peso}kg, Altura: ${item.altura} — IMC: ${item.imc.toFixed(2)} (${item.classificacao})`;
      historicoList.appendChild(li);
    });
  }

  // Evento clique calcular
  calcularBtn.addEventListener("click", () => {
    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

    if (isNaN(peso) || peso <= 0) {
      resultadoDiv.textContent = "Informe um peso válido.";
      return;
    }

    if (isNaN(altura) || altura <= 0) {
      resultadoDiv.textContent = "Informe uma altura válida.";
      return;
    }

    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    resultadoDiv.textContent = `Seu IMC é ${imc.toFixed(2)} (${classificacao})`;

    const dataAtual = new Date().toLocaleString();

    salvarHistorico({
      data: dataAtual,
      peso,
      altura: alturaInput.value,
      imc,
      classificacao,
    });

    carregarHistorico();
  });

  limparBtn.addEventListener("click", () => {
    localStorage.removeItem("historicoIMC");
    carregarHistorico();
  });

  // Carrega o histórico assim que a página abre
  carregarHistorico();
});
