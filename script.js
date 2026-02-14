
const telaConfiguracao = document.getElementById("tela-configuracao");
const telaRevelacao = document.getElementById("tela-revelacao");
const telaFinal = document.getElementById("tela-final");

const qtdJogadoresInput = document.getElementById("qtdJogadores");
const qtdImpostoresInput = document.getElementById("qtdImpostores");
const palavraSecretaInput = document.getElementById("palavraSecreta");
const usarNomesCheckbox = document.getElementById("usarNomes");
const areaNomes = document.getElementById("areaNomes");

const btnIniciar = document.getElementById("btnIniciar");
// const btnVerPapel = document.getElementById("btnVerPapel");
const btnProximo = document.getElementById("btnProximo");
const flipCard = document.getElementById("flipCard");
// const btnNovaRodada = document.getElementById("btnNovaRodada");
// const btnReconfigurar = document.getElementById("btnReconfigurar");

// const nomeJogador = document.getElementById("nomeJogador");
const resultadoPapel = document.getElementById("resultadoPapel");

const btnRevelarResultados = document.getElementById("btnRevelarResultados");
const btnNovoJogo = document.getElementById("btnNovoJogo");
const listaResultados = document.getElementById("listaResultados");

const antiEspiao = document.getElementById("antiEspiao");
const nomeAntiEspiao = document.getElementById("nomeAntiEspiao");
const btnEstouPronto = document.getElementById("btnEstouPronto");
const areaCarta = document.getElementById("areaCarta");
// const btnReconfigurar = document.getElementById("btnReconfigurar");


// ===============================
// VARIÁVEIS DE ESTADO
// ===============================
let jogadores = [];
let papeis = [];
let jogadorAtual = 0;
let configuracaoAtual = {};


// ===============================
// FUNÇÕES AUXILIARES
// ===============================
function mostrarTela(tela) {
    telaConfiguracao.classList.remove("ativa");
    telaRevelacao.classList.remove("ativa");
    telaFinal.classList.remove("ativa");

    tela.classList.add("ativa");
}

function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}


// ===============================
// GERAR CAMPOS DE NOMES
// ===============================
usarNomesCheckbox.addEventListener("change", () => {
    areaNomes.innerHTML = "";

    if (usarNomesCheckbox.checked) {
        const qtd = parseInt(qtdJogadoresInput.value);

        if (!qtd || qtd < 1) return;

        for (let i = 0; i < qtd; i++) {
            const input = document.createElement("input");
            input.type = "text";
            input.placeholder = `Nome do Jogador ${i + 1}`;
            input.classList.add("input-nome");
            input.style.marginBottom = "10px";
            areaNomes.appendChild(input);
        }
    }
});


// ===============================
// INICIAR JOGO
// ===============================
btnIniciar.addEventListener("click", () => {
    const qtdJogadores = parseInt(qtdJogadoresInput.value);
    const qtdImpostores = parseInt(qtdImpostoresInput.value);
    const palavraSecreta = palavraSecretaInput.value.trim();

    if (!qtdJogadores || !qtdImpostores || !palavraSecreta) {
        alert("Preencha todos os campos!");
        return;
    }

    if (qtdImpostores >= qtdJogadores) {
        alert("Impostores devem ser menos que jogadores!");
        return;
    }

    // Salva configuração para nova rodada
    configuracaoAtual = { qtdJogadores, qtdImpostores, palavraSecreta };

    // Define jogadores
    jogadores = [];

    if (usarNomesCheckbox.checked) {
        const inputs = document.querySelectorAll(".input-nome");
        inputs.forEach((input, index) => {
            jogadores.push(input.value || `Jogador ${index + 1}`);
        });
    } else {
        for (let i = 0; i < qtdJogadores; i++) {
            jogadores.push(`Jogador ${i + 1}`);
        }
    }

    // Criar papéis
    papeis = [];

    for (let i = 0; i < qtdJogadores - qtdImpostores; i++) {
        papeis.push(palavraSecreta);
    }

    for (let i = 0; i < qtdImpostores; i++) {
        papeis.push("IMPOSTOR");
    }

    embaralhar(papeis);

    jogadorAtual = 0;

    prepararRevelacao();
    mostrarTela(telaRevelacao);
});


// ===============================
// PREPARAR REVELAÇÃO
// ===============================
function prepararRevelacao() {

    // nomeJogador.textContent = jogadores[jogadorAtual];
    nomeAntiEspiao.textContent = jogadores[jogadorAtual];

    // Mostra anti-espião
    antiEspiao.classList.remove("oculto");
    areaCarta.classList.add("oculto");

    flipCard.classList.remove("virado");
    btnProximo.classList.add("oculto");
}

btnEstouPronto.addEventListener("click", () => {
    antiEspiao.classList.add("oculto");
    areaCarta.classList.remove("oculto");
});
// ===============================
// VER PAPEL
// ===============================
flipCard.addEventListener("click", () => {

    // Impede virar novamente
    if (flipCard.classList.contains("virado")) return;

    resultadoPapel.textContent = papeis[jogadorAtual];

    flipCard.classList.add("virado");

    btnProximo.classList.remove("oculto");

    // Vibração leve no celular
    if (navigator.vibrate) {
        navigator.vibrate(150);
    }
});


// ===============================
// PRÓXIMO JOGADOR
// ===============================
btnProximo.addEventListener("click", () => {
    jogadorAtual++;

    if (jogadorAtual >= jogadores.length) {
        mostrarTela(telaFinal);
    } else {
        prepararRevelacao();
    }
});

function mostrarResultados() {
    listaResultados.innerHTML = "";

    for (let i = 0; i < jogadores.length; i++) {
        const p = document.createElement("p");
        p.textContent = `${jogadores[i]} = ${papeis[i]}`;

        if (papeis[i] === "IMPOSTOR") {
            p.style.color = "#ff4d4d";
        }

        listaResultados.appendChild(p);
    }
}



btnRevelarResultados.addEventListener("click", () => {
    mostrarResultados();

    listaResultados.classList.remove("oculto");
    btnNovoJogo.classList.remove("oculto");
    btnRevelarResultados.classList.add("oculto");
});

btnNovoJogo.addEventListener("click", () => {
    location.reload();
});


