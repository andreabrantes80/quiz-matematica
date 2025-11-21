// script.js
let nivel = 1;
let pontuacao = 0;
let num1, num2, operacao, resultado;

function mostrarUltimaPontuacao() {
  const ultima = localStorage.getItem("ultimaPontuacao");
  if (ultima) {
    const msg = document.createElement("div");
    msg.id = "mensagemUltimaPontuacao";
    msg.textContent = `🎮 Última pontuação: ${ultima} pontos`;
    msg.style.position = "fixed";
    msg.style.top = "20px";
    msg.style.left = "50%";
    msg.style.transform = "translateX(-50%)";
    msg.style.backgroundColor = "#222";
    msg.style.color = "#fff";
    msg.style.padding = "10px 20px";
    msg.style.borderRadius = "8px";
    msg.style.zIndex = "1000";
    document.body.appendChild(msg);

    setTimeout(() => {
      msg.remove();
      gerarPergunta(); // Só inicia o jogo após mostrar a mensagem
    }, 6000);
  } else {
    gerarPergunta(); // Inicia direto se não houver pontuação anterior
  }
}

function gerarPergunta() {
  const aleatorio = Math.random();
  if (pontuacao >= 150) {
    // Escolhe entre operações mais difíceis
    const tipo = Math.floor(Math.random() * 4); // 0:+, 1:-, 2:*, 3:^
    switch (tipo) {
      case 0: // soma com números grandes
        num1 = Math.floor(Math.random() * 100) + 50;
        num2 = Math.floor(Math.random() * 100) + 50;
        operacao = "+";
        resultado = num1 + num2;
        break;
      case 1: // subtração com números grandes
        num1 = Math.floor(Math.random() * 200) + 50;
        num2 = Math.floor(Math.random() * 200) + 50;
        if (num1 < num2) [num1, num2] = [num2, num1];
        operacao = "-";
        resultado = num1 - num2;
        break;
      case 2: // multiplicação mais pesada
        num1 = Math.floor(Math.random() * 20) + 10;
        num2 = Math.floor(Math.random() * 20) + 10;
        operacao = "*";
        resultado = num1 * num2;
        break;
      case 3: // potência simples
        num1 = Math.floor(Math.random() * 5) + 2; // base
        num2 = Math.floor(Math.random() * 3) + 2; // expoente
        operacao = "^";
        resultado = Math.pow(num1, num2);
        break;
    }

  } else if (nivel === 1) {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    operacao = aleatorio < 0.5 ? "+" : "-";
    if (operacao === "+") {
      resultado = num1 + num2;
    } else {
      if (num1 < num2) {
        [num1, num2] = [num2, num1];
      }
      resultado = num1 - num2;
    }
  } else {
    operacao = aleatorio < 0.5 ? "*" : "/";
    if (operacao === "*") {
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      resultado = num1 * num2;
    } else {
      num2 = Math.floor(Math.random() * 9) + 1;
      const fator = Math.floor(Math.random() * 10) + 1;
      num1 = num2 * fator;
      resultado = num1 / num2;
    }
  }

  document.getElementById(
    "pergunta"
  ).textContent = `Quanto é ${num1} ${operacao} ${num2}?`;
  document.getElementById("resposta").value = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("continuarBtn").style.display = "none";
}

function verificarResposta() {
  const respostaUsuario = parseInt(document.getElementById("resposta").value);
  if (isNaN(respostaUsuario)) {
    document.getElementById("feedback").textContent =
      "Entrada inválida! Jogo encerrado.";
    document.getElementById("resposta").disabled = true;
    document.getElementById("reiniciarBtn").style.display = "inline-block";

    return;
  }

  if (respostaUsuario === resultado) {
    pontuacao += 10;

    // 🎉 Mensagem especial ao atingir 15 acertos (150 pontos)
    if (pontuacao === 150) {
      const msg = document.createElement("div");
      msg.textContent =
        "🎉 Parabéns! Você atingiu 15 acertos e desbloqueou um novo nível mais difícil!";
      msg.style.position = "fixed";
      msg.style.top = "20px";
      msg.style.left = "50%";
      msg.style.transform = "translateX(-50%)";
      msg.style.backgroundColor = "#4caf50";
      msg.style.color = "#fff";
      msg.style.padding = "10px 20px";
      msg.style.borderRadius = "8px";
      msg.style.zIndex = "1000";
      document.body.appendChild(msg);

      setTimeout(() => {
        msg.remove();
      }, 5000);
    }

    if (pontuacao % 100 === 0) {
      mostrarJacarezinho();
    }

    nivel++;
    document.getElementById(
      "feedback"
    ).textContent = `Correto! Sua pontuação: ${pontuacao} pontos.`;
    document.getElementById("continuarBtn").style.display = "inline-block";
  } else {
    document.getElementById("feedback").innerHTML = `
      ❌ Resposta incorreta! A resposta correta era: <strong>${resultado}</strong>.<br>
      🏁 Jogo encerrado! Sua pontuação final: <strong>${pontuacao}</strong> pontos.
    `;
    document.getElementById("resposta").disabled = true;
    document.getElementById("continuarBtn").style.display = "none";
    document.getElementById("reiniciarBtn").style.display = "inline-block";
  }

  document.getElementById("nivel").textContent = `Nível: ${nivel}`;
  document.getElementById("pontuacao").textContent = `Pontuação: ${pontuacao}`;
  localStorage.setItem("ultimaPontuacao", pontuacao);
}

function proximaPergunta() {
  document.getElementById("resposta").disabled = false;
  gerarPergunta();
}

function reiniciarJogo() {
  nivel = 1;
  pontuacao = 0;
  document.getElementById("resposta").disabled = false;
  document.getElementById("reiniciarBtn").style.display = "none";
  document.getElementById("continuarBtn").style.display = "none";
  document.getElementById("nivel").textContent = `Nível: ${nivel}`;
  document.getElementById("pontuacao").textContent = `Pontuação: ${pontuacao}`;
  gerarPergunta();
}

function mostrarJacarezinho() {
  const container = document.getElementById("jacarezinho-container");
  container.classList.add("show");
  setTimeout(() => {
    container.classList.remove("show");
  }, 3000);
}

// Inicializa o jogo
mostrarUltimaPontuacao();
