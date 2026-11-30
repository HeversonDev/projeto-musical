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


const tabelaSustenidos =
    document.getElementById("tabelaSustenidos");

const tabelaBemols =
    document.getElementById("tabelaBemols");


function criarLinhaCampoHarmonico(tonica) {

    const escala =
        gerarEscala(
            tonica,
            tiposDeEscala.maior
        );

    const campoHarmonico =
        gerarCampoHarmonico(escala);


    const linha =
        document.createElement("tr");

    linha.classList.add(
        "linha-campo-harmonico"
    );

    linha.dataset.tonica = tonica;


    const celulaTonica =
        document.createElement("td");

    celulaTonica.classList.add(
        "tonalidade"
    );

    celulaTonica.dataset.tonica =
        tonica;

    celulaTonica.textContent =
        tonica;

    linha.appendChild(celulaTonica);


    campoHarmonico.graus.forEach(
        grau => {

            const celula =
                document.createElement("td");

            celula.classList.add(
                "acorde"
            );

            celula.dataset.tonica =
                tonica;

            celula.dataset.grau =
                grau.grau;

            celula.dataset.nota =
                grau.nota;

            celula.dataset.funcao =
                grau.acorde.funcaoHarmonica;

            celula.textContent =
                grau.acorde.nome;

            linha.appendChild(celula);
        }
    );


    return linha;
}


function renderizarMapaCampoHarmonico(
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
                criarLinhaCampoHarmonico(
                    tonica
                );

            elementoTabela.appendChild(
                linha
            );
        }
    );
}


function inicializarMapaCampoHarmonico() {

    renderizarMapaCampoHarmonico(
        tonalidadesSustenidos,
        tabelaSustenidos
    );


    renderizarMapaCampoHarmonico(
        tonalidadesBemols,
        tabelaBemols
    );
}


inicializarMapaCampoHarmonico();