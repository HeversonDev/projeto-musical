// =========================================================
// ESCALA
// =========================================================


// =========================================================
// 1. TONALIDADES
// =========================================================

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


// =========================================================
// 2. ELEMENTOS DO HTML
// =========================================================

const tonalidadesSustenidosElemento =
    document.getElementById(
        "tonalidadesSustenidos"
    );

const tonalidadesBemolsElemento =
    document.getElementById(
        "tonalidadesBemols"
    );

const escalaDetalhes =
    document.getElementById(
        "escalaDetalhes"
    );

const nomeEscala =
    document.getElementById(
        "nomeEscala"
    );

const linhaNotas =
    document.getElementById(
        "linhaNotas"
    );

const linhaGraus =
    document.getElementById(
        "linhaGraus"
    );

const linhaIntervalos =
    document.getElementById(
        "linhaIntervalos"
    );

const tabelaNotas =
    document.getElementById(
        "tabelaNotas"
    );


// =========================================================
// 3. TONALIDADE SELECIONADA
// =========================================================

let botaoTonalidadeSelecionado = null;


// =========================================================
// 4. CRIAR BOTÃO DE TONALIDADE
// =========================================================

function criarBotaoTonalidade(
    tonica
) {

    const botao =
        document.createElement("button");

    botao.type = "button";

    botao.classList.add(
        "botao-tonalidade"
    );

    botao.dataset.tonica =
        tonica;

    botao.textContent =
        tonica;

    botao.addEventListener(
        "click",
        () => {

            selecionarTonalidade(
                tonica,
                botao
            );

        }
    );

    return botao;
}


// =========================================================
// 5. RENDERIZAR TONALIDADES
// =========================================================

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


// =========================================================
// 6. DESTACAR TONALIDADE
// =========================================================

function destacarTonalidade(
    botao
) {

    if (botaoTonalidadeSelecionado) {

        botaoTonalidadeSelecionado.classList.remove(
            "selecionado"
        );

    }

    botao.classList.add(
        "selecionado"
    );

    botaoTonalidadeSelecionado =
        botao;
}


// =========================================================
// 7. SELECIONAR TONALIDADE
// =========================================================

function selecionarTonalidade(
    tonica,
    botao
) {

    destacarTonalidade(
        botao
    );

    const escala =
        gerarEscala(
            tonica,
            tiposDeEscala.maior
        );

    exibirEscala(
        escala
    );
}


// =========================================================
// 8. EXIBIR ESCALA
// =========================================================

function exibirEscala(
    escala
) {

    nomeEscala.textContent =
        escala.nome;

    escalaDetalhes.hidden =
        false;

    renderizarLinhaNotas(
        escala
    );

    renderizarLinhaGraus(
        escala
    );

    renderizarLinhaIntervalos(
        escala
    );

    renderizarTabelaNotas(
        escala
    );
}


// =========================================================
// 9. RENDERIZAR NOTAS
// =========================================================

function renderizarLinhaNotas(
    escala
) {

    linhaNotas.innerHTML = "";

    escala.notas.forEach(
        (nota, indice) => {

            const elemento =
                document.createElement(
                    "div"
                );

            elemento.classList.add(
                "estrutura-valor"
            );

            if (indice === 0) {
                elemento.classList.add(
                    "tonica"
                );
            }

            elemento.textContent =
                nota.cifra;

            linhaNotas.appendChild(
                elemento
            );
        }
    );
}


// =========================================================
// 10. RENDERIZAR GRAUS
// =========================================================

function renderizarLinhaGraus(
    escala
) {

    linhaGraus.innerHTML = "";

    escala.graus.forEach(
        grau => {

            const elemento =
                document.createElement(
                    "div"
                );

            elemento.classList.add(
                "estrutura-valor"
            );

            elemento.textContent =
                grau.grau;

            linhaGraus.appendChild(
                elemento
            );
        }
    );
}


// =========================================================
// 11. RENDERIZAR INTERVALOS
// =========================================================

function renderizarLinhaIntervalos(
    escala
) {

    linhaIntervalos.innerHTML = "";

    escala.graus.forEach(
        grau => {

            const elemento =
                document.createElement(
                    "div"
                );

            elemento.classList.add(
                "estrutura-valor"
            );

            elemento.textContent =
                grau.intervalo;

            linhaIntervalos.appendChild(
                elemento
            );
        }
    );
}


// =========================================================
// 12. CRIAR LINHA DA TABELA
// =========================================================

function criarLinhaTabela(
    nota,
    grau,
    intervalo,
    funcao
) {

    const linha =
        document.createElement("tr");

    // -----------------------------------------------------
    // GRAU
    // -----------------------------------------------------

    const celulaGrau =
        document.createElement("td");

    celulaGrau.textContent =
        grau;

    linha.appendChild(
        celulaGrau
    );


    // -----------------------------------------------------
    // NOTA
    // -----------------------------------------------------

    const celulaNota =
        document.createElement("td");

    celulaNota.textContent =
        nota.cifra;

    linha.appendChild(
        celulaNota
    );


// -----------------------------------------------------
// INTERVALO
// -----------------------------------------------------

    const celulaIntervalo =
        document.createElement("td");

    celulaIntervalo.innerHTML = `
        <span class="intervalo-abreviacao">
            ${intervalo.abreviacao}
        </span>

        <span class="intervalo-nome">
            ${intervalo.nome}
        </span>
    `;

    linha.appendChild(
        celulaIntervalo
    );

    // FUNÇÃO
    const celulaFuncao =
        document.createElement("td");

    celulaFuncao.textContent =
        funcao;

    linha.appendChild(
        celulaFuncao
    );


    // -----------------------------------------------------
    // SEMITONS
    // -----------------------------------------------------

    const celulaSemitons =
        document.createElement("td");

    celulaSemitons.textContent =
        intervalo.semitons;

    linha.appendChild(
        celulaSemitons
    );


    // -----------------------------------------------------
    // OITAVA
    // -----------------------------------------------------

    const celulaOitava =
        document.createElement("td");

    celulaOitava.textContent =
        nota.oitava;

    linha.appendChild(
        celulaOitava
    );


    // -----------------------------------------------------
    // TIPO
    // -----------------------------------------------------

    const celulaTipo =
        document.createElement("td");

    celulaTipo.textContent =
    obterNomeTipoNota(
        nota.tipo
    );

    linha.appendChild(
        celulaTipo
    );


    return linha;
}


// =========================================================
// 13. RENDERIZAR TABELA
// =========================================================

function renderizarTabelaNotas(
    escala
) {

    tabelaNotas.innerHTML = "";

    const notaTonica =
        escala.notas[0];

    escala.notas.forEach(
        (nota, indice) => {

            const grau =
                escala.graus[indice];

            const intervalo =
                calcularIntervalo(
                    notaTonica,
                    nota
                );

            const linha =
            criarLinhaTabela(
                nota,
                grau.grau,
                intervalo,
                grau.funcaoGrau
            );

            tabelaNotas.appendChild(
                linha
            );

        }
    );
}


// =========================================================
// 14. NOME DO TIPO DA NOTA
// =========================================================

function obterNomeTipoNota(
    tipo
) {

    const nomes = {
        natural: "Natural",
        sustenido: "Sustenido",
        bemol: "Bemol"
    };

    return nomes[tipo] ?? tipo;
}





// =========================================================
//  INICIALIZAR
// =========================================================

function inicializarEscala() {

    renderizarTonalidades(
        tonalidadesSustenidos,
        tonalidadesSustenidosElemento
    );

    renderizarTonalidades(
        tonalidadesBemols,
        tonalidadesBemolsElemento
    );
}

inicializarEscala();