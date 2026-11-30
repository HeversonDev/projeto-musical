// =========================================================
// MAPA DE ESCALAS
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

let linhaEscalaSelecionada = null;

const mapaEscalas =
    document.getElementById("mapaEscalas");

const tabelaSustenidos =
    document.getElementById("tabelaSustenidos");

const tabelaBemols =
    document.getElementById("tabelaBemols");

const nomeEscalaSelecionada =
    document.getElementById("nomeEscalaSelecionada");

const notasEscalaSelecionada =
    document.getElementById("notasEscalaSelecionada");


// =========================================================
// 3. CRIAR UMA LINHA DE ESCALA
// =========================================================

function criarLinhaEscala(tonica) {

    const escala =
        gerarEscala(
            tonica,
            tiposDeEscala.maior
        );


    const linha =
        document.createElement("tr");

    linha.classList.add("linha-escala");

    linha.dataset.tonica =
        tonica;


    escala.notas.forEach(
        (nota, indice) => {

            const celula =
                document.createElement("td");

            celula.classList.add("nota");

            celula.dataset.nota =
                nota.cifra;

            celula.dataset.grau =
                indice + 1;

            celula.dataset.intervalo =
                escala.graus[indice].intervalo;

            celula.dataset.tonica =
                tonica;

            celula.textContent =
                nota.cifra;


            if (indice === 0) {

                celula.classList.add(
                    "nota-tonica"
                );
            }


            linha.appendChild(celula);
        }
    );


    linha.addEventListener(
        "click",
        () => {

            selecionarEscala(
                tonica,
                escala
            );
        }
    );


    return linha;
}


// =========================================================
// 4. RENDERIZAR TABELA
// =========================================================

function renderizarTabela(
    tonalidades,
    elementoTabela
) {

    if (!elementoTabela) {
        return;
    }


    elementoTabela.innerHTML = "";


    tonalidades.forEach(
        tonica => {

            const linha =
                criarLinhaEscala(tonica);

            elementoTabela.appendChild(
                linha
            );
        }
    );
}


// =========================================================
// 5. SELECIONAR ESCALA
// =========================================================

function selecionarEscala(
    tonica,
    escala
) {

    // =========================
    // REMOVER SELEÇÃO ANTERIOR
    // =========================

    if (linhaEscalaSelecionada) {

        linhaEscalaSelecionada.classList.remove(
            "linha-selecionada"
        );
    }


    // =========================
    // ENCONTRAR NOVA LINHA
    // =========================

    linhaEscalaSelecionada =
        document.querySelector(
            `.linha-escala[data-tonica="${tonica}"]`
        );


    if (linhaEscalaSelecionada) {

        linhaEscalaSelecionada.classList.add(
            "linha-selecionada"
        );
    }


    // =========================
    // TÍTULO
    // =========================

    nomeEscalaSelecionada.textContent =
        `${tonica} ${escala.tipo}`;


    // =========================
    // LIMPAR ESCALA ANTERIOR
    // =========================

    notasEscalaSelecionada.innerHTML =
        "";


    // =========================
    // CRIAR NOTAS
    // =========================

    escala.graus.forEach(
        (grau, indice) => {

            const elemento =
                document.createElement("div");

            elemento.classList.add(
                "nota"
            );


            elemento.dataset.nota =
                grau.nota;

            elemento.dataset.grau =
                grau.grau;

            elemento.dataset.intervalo =
                grau.intervalo;


            elemento.innerHTML = `
                <span class="nota-cifra">
                    ${grau.nota}
                </span>

                <span class="nota-grau">
                    ${grau.grau}
                </span>

                <span class="nota-intervalo">
                    ${grau.intervalo}
                </span>
            `;


            if (indice === 0) {

                elemento.classList.add(
                    "nota-tonica"
                );
            }


            notasEscalaSelecionada.appendChild(
                elemento
            );
        }
    );
}


// =========================================================
// 6. DESTACAR UMA NOTA
// =========================================================

function destacarNota(nota) {

    removerDestaque();


    if (!nota) {
        return;
    }


    const elementos =
        document.querySelectorAll(
            `[data-nota="${nota}"]`
        );


    elementos.forEach(
        elemento => {

            elemento.classList.add(
                "nota-destacada"
            );
        }
    );
}


// =========================================================
// 7. REMOVER DESTAQUE
// =========================================================

function removerDestaque() {

    const elementos =
        document.querySelectorAll(
            ".nota-destacada"
        );


    elementos.forEach(
        elemento => {

            elemento.classList.remove(
                "nota-destacada"
            );
        }
    );
}


// =========================================================
// 8. HOVER DAS NOTAS
// =========================================================

function configurarDestaqueNotas() {

    if (!mapaEscalas) {
        return;
    }


    mapaEscalas.addEventListener(
        "mouseover",
        event => {

            const elemento =
                event.target.closest(
                    "[data-nota]"
                );


            if (
                !elemento ||
                !mapaEscalas.contains(elemento)
            ) {
                return;
            }


            destacarNota(
                elemento.dataset.nota
            );
        }
    );


    mapaEscalas.addEventListener(
        "mouseout",
        event => {

            const elemento =
                event.target.closest(
                    "[data-nota]"
                );


            if (
                !elemento ||
                !mapaEscalas.contains(elemento)
            ) {
                return;
            }


            const relacionado =
                event.relatedTarget;


            /*
                Se o mouse apenas passou de um
                elemento filho para outro elemento
                dentro da mesma nota, não removemos
                o destaque.
            */

            if (
                relacionado &&
                elemento.contains(relacionado)
            ) {
                return;
            }


            removerDestaque();
        }
    );
}


// =========================================================
// 9. INICIALIZAR MAPA
// =========================================================

function inicializarMapaEscalas() {

    renderizarTabela(
        tonalidadesSustenidos,
        tabelaSustenidos
    );


    renderizarTabela(
        tonalidadesBemols,
        tabelaBemols
    );


    configurarDestaqueNotas();
}


inicializarMapaEscalas();