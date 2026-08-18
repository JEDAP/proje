let vida = 100;
let pontos = 0;
let inventario = [];


// ===============================
// ELEMENTOS HTML
// ===============================

const vidaElemento = document.getElementById("vida");
const pontosElemento = document.getElementById("pontos");
const inventarioElemento = document.getElementById("inventario");

const tituloElemento = document.getElementById("titulo");
const textoElemento = document.getElementById("texto");
const emojiElemento = document.getElementById("emoji");
const opcoesElemento = document.getElementById("opcoes");


// ===============================
// ATUALIZAÇÃO DA INTERFACE
// ===============================

function atualizarStatus() {

    vidaElemento.textContent = vida;
    pontosElemento.textContent = pontos;

    if (inventario.length === 0) {
        inventarioElemento.textContent = "Vazio";
    } else {
        inventarioElemento.textContent = inventario.join(", ");
    }
}


// ===============================
// ALTERAÇÃO DA CENA
// ===============================

function mostrarCena(titulo, texto, emoji, opcoes) {

    tituloElemento.textContent = titulo;
    textoElemento.textContent = texto;
    emojiElemento.textContent = emoji;

    opcoesElemento.innerHTML = "";

    opcoes.forEach((opcao, indice) => {

        const botao = document.createElement("button");

        botao.textContent = opcao.texto;

        botao.onclick = function () {
            escolherOpcao(opcao.acao);
        };

        opcoesElemento.appendChild(botao);
    });

    atualizarStatus();
}


// ===============================
// SISTEMA DE DECISÕES
// ===============================

function escolherOpcao(acao) {

    switch (acao) {

        case "floresta":
            cenaFloresta();
            break;

        case "aldeia":
            cenaAldeia();
            break;

        case "ponte":
            cenaPonte();
            break;

        case "caverna":
            cenaCaverna();
            break;

        case "espada":
            pegarEspada();
            break;

        case "cristal":
            pegarCristal();
            break;

        case "luta":
            lutar();
            break;

        case "fugir":
            fugir();
            break;

        case "finalBom":
            finalBom();
            break;

        case "finalRuim":
            finalRuim();
            break;
    }
}


// ===============================
// CENA 1
// ===============================

function cenaFloresta() {

    mostrarCena(
        "A Floresta Escura",
        "Você entra na floresta. Depois de alguns minutos, encontra dois caminhos.",
        "🌲",
        [
            {
                texto: "🌉 Seguir pela ponte",
                acao: "ponte"
            },
            {
                texto: "🕳️ Entrar na caverna",
                acao: "caverna"
            }
        ]
    );
}


// ===============================
// CENA 2
// ===============================

function cenaAldeia() {

    pontos += 10;

    mostrarCena(
        "A Aldeia dos Programadores",
        "Um velho programador percebe que você está procurando o Cristal da Lógica. Ele entrega uma espada de código.",
        "🏘️",
        [
            {
                texto: "⚔️ Aceitar a espada",
                acao: "espada"
            },
            {
                texto: "🌲 Ir para a floresta",
                acao: "floresta"
            }
        ]
    );
}


// ===============================
// ESPADA
// ===============================

function pegarEspada() {

    if (!inventario.includes("Espada")) {
        inventario.push("Espada");
        pontos += 20;
    }

    mostrarCena(
        "A Espada de Código",
        "Você recebeu uma espada especial. Ela aumenta suas chances contra os perigos da floresta.",
        "⚔️",
        [
            {
                texto: "🌲 Entrar na floresta",
                acao: "floresta"
            }
        ]
    );
}


// ===============================
// PONTE
// ===============================

function cenaPonte() {

    mostrarCena(
        "A Ponte Quebrada",
        "A ponte parece instável. Do outro lado existe uma luz brilhante.",
        "🌉",
        [
            {
                texto: "🚶 Atravessar",
                acao: "luta"
            },
            {
                texto: "↩️ Voltar",
                acao: "floresta"
            }
        ]
    );
}


// ===============================
// CAVERNA
// ===============================

function cenaCaverna() {

    mostrarCena(
        "A Caverna Misteriosa",
        "Você encontra um baú antigo. Dentro dele existe algo brilhante.",
        "🕳️",
        [
            {
                texto: "💎 Abrir o baú",
                acao: "cristal"
            },
            {
                texto: "🚪 Sair da caverna",
                acao: "floresta"
            }
        ]
    );
}


// ===============================
// CRISTAL
// ===============================

function pegarCristal() {

    if (!inventario.includes("Cristal")) {
        inventario.push("Cristal");
        pontos += 50;
    }

    mostrarCena(
        "O Cristal da Lógica",
        "Você encontrou o lendário Cristal da Lógica! Mas ainda precisa decidir o que fazer com ele.",
        "💎",
        [
            {
                texto: "🏰 Levar o cristal ao reino",
                acao: "finalBom"
            },
            {
                texto: "💰 Guardar para você",
                acao: "finalRuim"
            }
        ]
    );
}


// ===============================
// BATALHA
// ===============================

function lutar() {

    let dano = Math.floor(Math.random() * 30) + 10;

    vida -= dano;

    if (vida <= 0) {
        vida = 0;
        finalMorte();
        return;
    }

    pontos += 15;

    mostrarCena(
        "O Guardião da Ponte",
        `Você enfrentou o guardião e perdeu ${dano} pontos de vida. O caminho está livre!`,
        "🐉",
        [
            {
                texto: "➡️ Continuar",
                acao: "caverna"
            },
            {
                texto: "🏃 Fugir",
                acao: "fugir"
            }
        ]
    );
}


// ===============================
// FUGA
// ===============================

function fugir() {

    vida -= 10;

    mostrarCena(
        "Você fugiu!",
        "O guardião não conseguiu alcançá-lo, mas você se machucou durante a fuga.",
        "🏃",
        [
            {
                texto: "🌲 Continuar pela floresta",
                acao: "floresta"
            }
        ]
    );
}


// ===============================
// FINAL BOM
// ===============================

function finalBom() {

    pontos += 100;

    mostrarCena(
        "🏆 Final Heroico",
        `Você entregou o Cristal da Lógica ao reino e salvou milhares de pessoas! Sua pontuação final foi ${pontos} pontos.`,
        "👑",
        []
    );
}


// ===============================
// FINAL RUIM
// ===============================

function finalRuim() {

    mostrarCena(
        "💰 Final do Ganancioso",
        `Você decidiu ficar com o cristal. A ganância fez você perder a oportunidade de se tornar um verdadeiro herói. Pontuação: ${pontos}.`,
        "😈",
        []
    );
}


// ===============================
// FINAL DE MORTE
// ===============================

function finalMorte() {

    mostrarCena(
        "💀 Fim da Aventura",
        "Sua vida chegou a zero. A floresta venceu desta vez...",
        "💀",
        []
    );
}


// ===============================
// REINICIAR
// ===============================

function reiniciarJogo() {

    vida = 100;
    pontos = 0;
    inventario = [];

    mostrarCena(
        "A Floresta dos Algoritmos",
        "Você acordou diante de uma floresta misteriosa. Dizem que no centro dela existe o lendário Cristal da Lógica.",
        "🏰",
        [
            {
                texto: "🌲 Entrar na floresta",
                acao: "floresta"
            },
            {
                texto: "🏠 Procurar uma aldeia",
                acao: "aldeia"
            }
        ]
    );
}


// ===============================
// INICIAR JOGO
// ===============================

atualizarStatus();