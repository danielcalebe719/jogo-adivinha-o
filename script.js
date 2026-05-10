let numeroSecreto = Math.floor(Math.random() * 100) + 1;

let totalTentativas = 0;

let historico = [];

function adivinhar() {

    let numeroJogador = Number(document.getElementById("numero").value);

    totalTentativas++;

    historico.push(numeroJogador);

    if (numeroJogador === numeroSecreto) {

        document.getElementById("mensagem").innerHTML =
            " Parabéns! Você acertou!";

        finalizarJogo();

    } else if (numeroJogador > numeroSecreto) {

        document.getElementById("mensagem").innerHTML =
            " Muito alto!";

    } else {

        document.getElementById("mensagem").innerHTML =
            " Muito baixo!";
    }

    document.getElementById("tentativas").innerHTML =
        "Tentativas: " + historico.join(", ");

    if (totalTentativas >= 10 && numeroJogador !== numeroSecreto) {

        document.getElementById("mensagem").innerHTML =
            "Você perdeu! O número era " + numeroSecreto;

        finalizarJogo();
    }
}

function finalizarJogo() {

    document.getElementById("numero").disabled = true;
}

function novoJogo() {

    numeroSecreto = Math.floor(Math.random() * 100) + 1;

    totalTentativas = 0;

    historico = [];

    document.getElementById("mensagem").innerHTML = "";

    document.getElementById("tentativas").innerHTML = "";

    document.getElementById("numero").value = "";

    document.getElementById("numero").disabled = false;
}