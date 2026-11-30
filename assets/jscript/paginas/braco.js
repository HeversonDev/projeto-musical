
const tonalidadesDoBraco = [
    "C", "G", "D", "A", "E", "B", "F#", "C#",
    "F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"
];

function preencherSeletorDeEscalas(seletorEscala) {
    tonalidadesDoBraco.forEach(tonica => {
        const opcao = document.createElement("option");

        opcao.value = tonica;
        opcao.textContent = `${tonica} maior`;

        seletorEscala.appendChild(opcao);
    });
}

function inicializarPaginaBraco() {
    const seletorEscala = document.getElementById("seletor-escala");
    const seletorCasas = document.getElementById("seletor-casas");
    const resumoEscala = document.getElementById("resumo-escala");
    const resumoGraus = document.getElementById("resumo-graus");
    const checkboxesGraus = document.querySelectorAll(
        'input[name="graus"]'
    );

    if (
        !seletorEscala ||
        !seletorCasas ||
        !resumoEscala ||
        !resumoGraus
    ) {
        throw new Error(
            "Não foi possível encontrar todos os elementos necessários da página do braço."
        );
    }

    renderizarLegendaDosGraus();

    preencherSeletorDeEscalas(seletorEscala);

    const instrumento = instrumentos.violao;

    function atualizarVisualizacaoBraco() {
        const quantidadeCasas = Number(seletorCasas.value);

        if (!Number.isInteger(quantidadeCasas) || quantidadeCasas < 0) {
            throw new Error("A quantidade de casas selecionada é inválida.");
        }

        // Gerar todas as posições do braço.
        let posicoesBraco = gerarPosicoesDoBraco(quantidadeCasas);

        // Gerar a escala, caso uma tonalidade esteja selecionada.
        let escala = null;

        if (seletorEscala.value !== "") {
            escala = gerarEscala(
                seletorEscala.value,
                tiposDeEscala.maior
            );

            posicoesBraco = aplicarGrafiaDaEscalaAoBraco(
                posicoesBraco,
                escala
            );
        }

        // Coletar os graus marcados nos checkboxes.
        const grausSelecionados = escala
            ? Array.from(checkboxesGraus)
                .filter(checkbox => checkbox.checked)
                .map(checkbox => Number(checkbox.value))
            : [];

        // Criar o estado visual.
        const selecaoDeGraus = criarSelecaoDeGraus(
            grausSelecionados
        );

        const estadoVisual = criarEstadoDeVisualizacao(
            selecaoDeGraus
        );

        // Preparar os dados e desenhar o braço.
        const dadosBraco = criarDadosDoBracoParaVisualizacao(
            posicoesBraco,
            instrumento,
            escala,
            estadoVisual
        );

        renderizarBraco(dadosBraco);

        // Atualizar o resumo da escala.
        if (escala === null) {
            resumoEscala.textContent =
                "Exibindo todas as notas do braço.";
        } else {
            resumoEscala.textContent =
                `Escala ${escala.tonica} maior selecionada. ` +
                "As notas da escala estão identificadas no braço.";
        }

        // Atualizar o resumo dos graus.
        if (escala === null) {
            resumoGraus.textContent =
                "Selecione uma escala para destacar seus graus.";
        } else if (grausSelecionados.length === 0) {
            resumoGraus.textContent =
                "Nenhum grau selecionado.";
        } else {
            resumoGraus.textContent =
                `Graus destacados: ${grausSelecionados.join(", ")}.`;
        }

        // Os graus só podem ser destacados quando existe uma escala.
        checkboxesGraus.forEach(checkbox => {
            checkbox.disabled = escala === null;
        });
    }

    // Atualizar quando a tonalidade mudar.
    seletorEscala.addEventListener(
        "change",
        atualizarVisualizacaoBraco
    );

    // Atualizar quando um grau for marcado ou desmarcado.
    checkboxesGraus.forEach(checkbox => {
        checkbox.addEventListener(
            "change",
            atualizarVisualizacaoBraco
        );
    });

    // Atualizar quando a quantidade de casas mudar.
    seletorCasas.addEventListener(
        "change",
        atualizarVisualizacaoBraco
    );

    // Renderizar o estado inicial da página.
    atualizarVisualizacaoBraco();
}

document.addEventListener("DOMContentLoaded", () => {
    inicializarPaginaBraco();
});
