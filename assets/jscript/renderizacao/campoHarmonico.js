const tonalidadesSustenidos = [
    "C",
    "G",
    "D",
    "A",
    "E",
    "B",
    "F#",
    "C#"
];

const tonalidadesBemols = [
    "C",
    "F",
    "Bb",
    "Eb",
    "Ab",
    "Db",
    "Gb",
    "Cb"
];


const tonalidadesSustenidosElemento =
    document.getElementById("tonalidadesSustenidos");

const tonalidadesBemolsElemento =
    document.getElementById("tonalidadesBemols");


const campoHarmonicoDetalhes =
    document.getElementById("campoHarmonicoDetalhes");

const nomeCampoHarmonico =
    document.getElementById("nomeCampoHarmonico");

const linhaGraus =
    document.getElementById("linhaGraus");

const linhaAcordes =
    document.getElementById("linhaAcordes");

const linhaNotas =
    document.getElementById("linhaNotas");

const tabelaAcordes =
    document.getElementById("tabelaAcordes");


let botaoTonicaSelecionado = null;


/* =================================
   CRIAR BOTÃO DE TONALIDADE
================================= */

function criarBotaoTonalidade(tonica) {

    const botao =
        document.createElement("button");

    botao.type = "button";

    botao.classList.add(
        "botao-tonalidade"
    );

    botao.dataset.tonica = tonica;

    botao.textContent = tonica;


    botao.addEventListener(
        "click",
        () => selecionarTonica(tonica, botao)
    );


    return botao;
}


/* =================================
   RENDERIZAR TONALIDADES
================================= */

function renderizarTonalidades(
    tonalidades,
    elemento
) {

    if (!elemento) {
        return;
    }


    elemento.innerHTML = "";


    tonalidades.forEach(
        tonica => {

            const botao =
                criarBotaoTonalidade(
                    tonica
                );

            elemento.appendChild(
                botao
            );
        }
    );
}


/* =================================
   SELECIONAR TÔNICA
================================= */

function selecionarTonica(
    tonica,
    botao
) {

    if (botaoTonicaSelecionado) {

        botaoTonicaSelecionado.classList.remove(
            "selecionado"
        );

    }


    botao.classList.add(
        "selecionado"
    );

    botaoTonicaSelecionado =
        botao;


    const escala =
        gerarEscala(
            tonica,
            tiposDeEscala.maior
        );


    const campoHarmonico =
        gerarCampoHarmonico(
            escala
        );


    renderizarCampoHarmonico(
        campoHarmonico
    );
}


/* =================================
   RENDERIZAR CAMPO HARMÔNICO
================================= */

function renderizarCampoHarmonico(
    campoHarmonico
) {

    campoHarmonicoDetalhes.hidden = false;


    nomeCampoHarmonico.textContent =
        campoHarmonico.escala;


    renderizarLinhaGraus(
        campoHarmonico
    );


    renderizarLinhaAcordes(
        campoHarmonico
    );


    renderizarLinhaNotas(
        campoHarmonico
    );


    renderizarTabelaAcordes(
        campoHarmonico
    );
}


/* =================================
   LINHA DOS GRAUS
================================= */

function renderizarLinhaGraus(
    campoHarmonico
) {

    linhaGraus.innerHTML = "";


    campoHarmonico.graus.forEach(
        grau => {

            const elemento =
                document.createElement("div");

            elemento.classList.add(
                "estrutura-valor"
            );

            elemento.dataset.grau =
                grau.grau;

            elemento.textContent =
                obterSimboloGrau(
                    grau.grau
                );


            if (grau.grau === 1) {

                elemento.classList.add(
                    "tonica"
                );

            }


            linhaGraus.appendChild(
                elemento
            );
        }
    );
}


/* =================================
   LINHA DOS ACORDES
================================= */

function renderizarLinhaAcordes(
    campoHarmonico
) {

    linhaAcordes.innerHTML = "";


    campoHarmonico.graus.forEach(
        grau => {

            const elemento =
                document.createElement("div");

            elemento.classList.add(
                "estrutura-valor"
            );

            elemento.dataset.grau =
                grau.grau;

            elemento.dataset.acorde =
                grau.acorde.nome;

            elemento.textContent =
                grau.acorde.nome;


            if (grau.grau === 1) {

                elemento.classList.add(
                    "tonica"
                );

            }


            linhaAcordes.appendChild(
                elemento
            );
        }
    );
}


/* =================================
   LINHA DAS NOTAS
================================= */

function renderizarLinhaNotas(
    campoHarmonico
) {

    linhaNotas.innerHTML = "";


    campoHarmonico.graus.forEach(
        grau => {

            const elemento =
                document.createElement("div");

            elemento.classList.add(
                "estrutura-valor"
            );

            elemento.dataset.grau =
                grau.grau;

            elemento.dataset.nota =
                grau.nota;

            elemento.textContent =
                grau.nota;


            if (grau.grau === 1) {

                elemento.classList.add(
                    "tonica"
                );

            }


            linhaNotas.appendChild(
                elemento
            );
        }
    );
}


/* =================================
   TABELA DE ACORDES
================================= */

function renderizarTabelaAcordes(
    campoHarmonico
) {

    tabelaAcordes.innerHTML = "";


    campoHarmonico.graus.forEach(
        grau => {

            const linha =
                document.createElement("tr");


            /* GRAU */

            const celulaGrau =
                document.createElement("td");

            celulaGrau.textContent =
                obterSimboloGrau(
                    grau.grau
                );


            /* ACORDE */

            const celulaAcorde =
                document.createElement("td");

            celulaAcorde.textContent =
                grau.acorde.nome;


            /* FUNÇÃO HARMÔNICA */

            const celulaFuncao =
                document.createElement("td");

            celulaFuncao.textContent =
                grau.acorde.funcaoHarmonica;


            /* TRÍADE */

            const celulaTriade =
                document.createElement("td");

            celulaTriade.textContent =
                grau.acorde.notas
                    .map(nota => nota.cifra)
                    .join(" - ");


            /* TIPO */

            const celulaTipo =
                document.createElement("td");

            celulaTipo.textContent =
                grau.acorde.tipo;


            linha.appendChild(
                celulaGrau
            );

            linha.appendChild(
                celulaAcorde
            );

            linha.appendChild(
                celulaFuncao
            );

            linha.appendChild(
                celulaTriade
            );

            linha.appendChild(
                celulaTipo
            );


            if (grau.grau === 1) {

                linha.classList.add(
                    "linha-tonica"
                );

            }


            tabelaAcordes.appendChild(
                linha
            );
        }
    );
}


/* =================================
   SÍMBOLOS DOS GRAUS
================================= */

function obterSimboloGrau(grau) {

    const simbolos = {
        1: "I",
        2: "ii",
        3: "iii",
        4: "IV",
        5: "V",
        6: "vi",
        7: "vii°"
    };


    return simbolos[grau] ?? grau;
}


/* =================================
   INICIALIZAÇÃO
================================= */

function inicializarCampoHarmonico() {

    renderizarTonalidades(
        tonalidadesSustenidos,
        tonalidadesSustenidosElemento
    );


    renderizarTonalidades(
        tonalidadesBemols,
        tonalidadesBemolsElemento
    );
}


inicializarCampoHarmonico();