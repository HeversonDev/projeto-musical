(function () {
    "use strict";

    const tonalidades = ["C", "G", "D", "A", "E", "B", "F#", "C#", "F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"];
    const progressos = [
        [1, 5, 6, 4],
        [1, 6, 4, 5],
        [6, 4, 1, 5],
        [1, 5, 4, 5],
        [1, 4, 5, 1],
        [1, 4, 6, 5],
        [6, 5, 4, 5],
        [1, 3, 4, 5],
        [1, 6, 2, 5],
        [2, 5, 1, 6]
    ];
    const simbolosGraus = ["I", "II", "III", "IV", "V", "VI", "VII"];

    function inicializar() {
        const seletorTonalidade = document.getElementById("seletorTonalidade");
        const seletorProgressao = document.getElementById("seletorProgressao");
        const checkboxGraus = document.getElementById("mostrarGraus");
        const checkboxCifras = document.getElementById("mostrarCifras");
        if (!seletorTonalidade || !seletorProgressao || !checkboxGraus || !checkboxCifras) {
            console.error("Estudo de Progressões: elementos de configuração não encontrados.");
            return;
        }

        tonalidades.forEach(tonalidade => {
            const opcao = document.createElement("option");
            opcao.value = tonalidade;
            opcao.textContent = `${tonalidade} maior`;
            seletorTonalidade.appendChild(opcao);
        });

        progressos.forEach((graus, indice) => {
            const opcao = document.createElement("option");
            opcao.value = String(indice);
            opcao.textContent = graus.map(grau => simbolosGraus[grau - 1]).join(" – ");
            seletorProgressao.appendChild(opcao);
        });

        function atualizarVisualizacao() {
            const tonalidade = seletorTonalidade.value;
            const indiceProgressao = seletorProgressao.value;
            const area = document.getElementById("areaProgressao");
            if (!tonalidade || indiceProgressao === "") {
                area.hidden = true;
                return;
            }
            const escala = gerarEscala(tonalidade, tiposDeEscala.maior);
            const campo = gerarCampoHarmonico(escala);
            const progressao = {
                graus: progressos[Number(indiceProgressao)],
                simbolos: progressos[Number(indiceProgressao)].map(grau => simbolosGraus[grau - 1])
            };
            window.progressaoAcordesRenderizacao.renderizarProgressao({
                campo,
                tonalidade,
                progressao,
                mostrarGraus: checkboxGraus.checked,
                mostrarCifras: checkboxCifras.checked
            });
        }

        [seletorTonalidade, seletorProgressao]
            .forEach(controle => controle.addEventListener("change", atualizarVisualizacao));

        [checkboxGraus, checkboxCifras].forEach(checkbox => {
            checkbox.addEventListener("change", evento => {
                if (!checkboxGraus.checked && !checkboxCifras.checked) {
                    evento.currentTarget.checked = true;
                }
                atualizarVisualizacao();
            });
        });
    }

    document.addEventListener("DOMContentLoaded", inicializar);
})();
