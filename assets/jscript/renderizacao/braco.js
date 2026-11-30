// função para filtrar as posições por graus
function filtrarPosicoesPorGraus(
    posicoesBraco,
    selecaoDeGraus
) {

    if (!Array.isArray(posicoesBraco)) {
        throw new Error(
            "As posições do braço devem ser informadas em um array."
        );
    }

    if (
        !selecaoDeGraus ||
        typeof selecaoDeGraus !== "object"
    ) {
        throw new Error(
            "A seleção de graus deve ser um objeto."
        );
    }

    if (!Array.isArray(selecaoDeGraus.graus)) {
        throw new Error(
            "A seleção de graus deve possuir um array de graus."
        );
    }

    return posicoesBraco.filter(
        posicao =>
            selecaoDeGraus.graus.includes(
                posicao.grau
            )
    );
}

// função para selecionar graus desejados
function criarSelecaoDeGraus(graus) {

    if (!Array.isArray(graus)) {
        throw new Error(
            "Os graus devem ser informados em um array."
        );
    }

    return {
        graus: [...graus]
    };
}

// função para criar estado de visualização do braço
function criarEstadoDeVisualizacao(
    selecaoDeGraus
) {

    if (
        !selecaoDeGraus ||
        typeof selecaoDeGraus !== "object"
    ) {
        throw new Error(
            "A seleção de graus deve ser um objeto."
        );
    }

    if (!Array.isArray(selecaoDeGraus.graus)) {
        throw new Error(
            "A seleção de graus deve possuir um array de graus."
        );
    }

    return {
        selecaoDeGraus: {
            graus: [...selecaoDeGraus.graus]
        }
    };
}

// função para obter posições destacadas
function obterPosicoesDestacadas(
    posicoesBraco,
    estadoVisual
) {

    if (!Array.isArray(posicoesBraco)) {
        throw new Error(
            "As posições do braço devem ser informadas em um array."
        );
    }

    if (
        !estadoVisual ||
        typeof estadoVisual !== "object"
    ) {
        throw new Error(
            "O estado visual deve ser um objeto."
        );
    }

    if (
        !estadoVisual.selecaoDeGraus ||
        typeof estadoVisual.selecaoDeGraus !== "object"
    ) {
        throw new Error(
            "O estado visual deve possuir uma seleção de graus."
        );
    }

    if (
        !Array.isArray(
            estadoVisual.selecaoDeGraus.graus
        )
    ) {
        throw new Error(
            "A seleção de graus deve possuir um array de graus."
        );
    }

    const grausSelecionados =
        estadoVisual.selecaoDeGraus.graus;

    return posicoesBraco.filter(
        posicao =>
            grausSelecionados.includes(
                posicao.grau
            )
    );
}

// regras para visualização dos graus no braço
const configuracaoVisualGraus = {

    1: {
        classe: "grau-1",
        tema: "tonica"
    },

    2: {
        classe: "grau-2",
        tema: "supertônica"
    },

    3: {
        classe: "grau-3",
        tema: "mediante"
    },

    4: {
        classe: "grau-4",
        tema: "subdominante"
    },

    5: {
        classe: "grau-5",
        tema: "dominante"
    },

    6: {
        classe: "grau-6",
        tema: "superdominante"
    },

    7: {
        classe: "grau-7",
        tema: "sensivel"
    }

};

// função para obter configuração visual do grau
function obterConfiguracaoVisualDoGrau(posicao) {

    if (!posicao || typeof posicao !== "object") {
        throw new Error(
            "A posição deve ser informada como um objeto."
        );
    }

    if (posicao.grau === null || posicao.grau === undefined) {
        return null;
    }

    const configuracao =
        configuracaoVisualGraus[posicao.grau];

    if (!configuracao) {
        throw new Error(
            `Não existe configuração visual para o grau ${posicao.grau}.`
        );
    }

    return configuracao;
}

// função para aplicar configurações visuais no braço
function aplicarConfiguracaoVisualAoBraco(
    posicoesBraco
) {

    if (!Array.isArray(posicoesBraco)) {
        throw new Error(
            "As posições do braço devem ser informadas em um array."
        );
    }

    return posicoesBraco.map(posicao => {

        const configuracaoVisual =
            obterConfiguracaoVisualDoGrau(posicao);

        return {
            ...posicao,
            configuracaoVisual: configuracaoVisual
        };
    });
}

// função para aplicar seleção visual 
function aplicarSelecaoVisual(
    posicoesBracoComVisual,
    estadoVisual
) {

    if (!Array.isArray(posicoesBracoComVisual)) {
        throw new Error(
            "As posições do braço com visual devem ser informadas em um array."
        );
    }

    if (
        !estadoVisual ||
        typeof estadoVisual !== "object"
    ) {
        throw new Error(
            "O estado visual deve ser um objeto."
        );
    }

    if (
        !estadoVisual.selecaoDeGraus ||
        typeof estadoVisual.selecaoDeGraus !== "object"
    ) {
        throw new Error(
            "O estado visual deve possuir uma seleção de graus."
        );
    }

    if (
        !Array.isArray(
            estadoVisual.selecaoDeGraus.graus
        )
    ) {
        throw new Error(
            "A seleção de graus deve possuir um array de graus."
        );
    }

    const grausSelecionados =
        estadoVisual.selecaoDeGraus.graus;

    return posicoesBracoComVisual.map(posicao => {

        const destacada =
            posicao.grau !== null &&
            grausSelecionados.includes(
                posicao.grau
            );

        return {
            ...posicao,
            destacada: destacada
        };
    });
}


// função para criar os dados finais do braço para visualização
function criarDadosDoBracoParaVisualizacao(
    posicoesBraco,
    instrumento,
    escala,
    estadoVisual
) {

    // 1. Validar as posições do braço
    if (!Array.isArray(posicoesBraco)) {
        throw new Error(
            "As posições do braço devem ser informadas em um array."
        );
    }

    // 2. Validar o instrumento
    if (
        !instrumento ||
        typeof instrumento !== "object" ||
        Array.isArray(instrumento)
    ) {
        throw new Error(
            "O instrumento deve ser informado como um objeto."
        );
    }

    if (
        typeof instrumento.nome !== "string" ||
        instrumento.nome.trim() === ""
    ) {
        throw new Error(
            "O instrumento deve possuir um nome válido."
        );
    }

    if (
        !Number.isInteger(instrumento.quantidadeCordas) ||
        instrumento.quantidadeCordas < 1
    ) {
        throw new Error(
            "A quantidade de cordas deve ser um número inteiro positivo."
        );
    }

    // 3. Validar a escala, caso exista
    if (escala !== null) {

        if (
            !escala ||
            typeof escala !== "object" ||
            Array.isArray(escala)
        ) {
            throw new Error(
                "A escala deve ser um objeto ou null."
            );
        }

        if (
            typeof escala.tonica !== "string" ||
            escala.tonica.trim() === ""
        ) {
            throw new Error(
                "A escala deve possuir uma tônica válida."
            );
        }

        if (
            typeof escala.tipo !== "string" ||
            escala.tipo.trim() === ""
        ) {
            throw new Error(
                "A escala deve possuir um tipo válido."
            );
        }
    }

    // 4. Validar o estado visual
    if (
        !estadoVisual ||
        typeof estadoVisual !== "object" ||
        Array.isArray(estadoVisual)
    ) {
        throw new Error(
            "O estado visual deve ser informado como um objeto."
        );
    }

    if (
        !estadoVisual.selecaoDeGraus ||
        typeof estadoVisual.selecaoDeGraus !== "object" ||
        !Array.isArray(estadoVisual.selecaoDeGraus.graus)
    ) {
        throw new Error(
            "O estado visual deve possuir uma seleção com um array de graus."
        );
    }

    // 5. Validar cada posição
    posicoesBraco.forEach((posicao, indice) => {

        if (
            !posicao ||
            typeof posicao !== "object" ||
            Array.isArray(posicao)
        ) {
            throw new Error(
                `A posição de índice ${indice} deve ser um objeto.`
            );
        }

        if (
            !Number.isInteger(posicao.corda) ||
            posicao.corda < 1 ||
            posicao.corda > instrumento.quantidadeCordas
        ) {
            throw new Error(
                `A corda da posição de índice ${indice} é inválida.`
            );
        }

        if (
            !Number.isInteger(posicao.casa) ||
            posicao.casa < 0
        ) {
            throw new Error(
                `A casa da posição de índice ${indice} é inválida.`
            );
        }

        if (
            typeof posicao.nota !== "string" ||
            posicao.nota.trim() === ""
        ) {
            throw new Error(
                `A nota da posição de índice ${indice} é inválida.`
            );
        }
    });

    // 6. Preparar as posições conforme a escala
    const posicoesPreparadas = escala === null
        ? posicoesBraco.map(posicao => ({
            ...posicao,
            grau: null,
            intervalo: null
        }))
        : posicoesBraco;

    // 7. Acrescentar as configurações visuais dos graus
    const posicoesComVisual =
        aplicarConfiguracaoVisualAoBraco(
            posicoesPreparadas
        );

    // 8. Aplicar o estado de destaque sem remover posições
    const posicoesVisualizadas =
        aplicarSelecaoVisual(
            posicoesComVisual,
            estadoVisual
        );

    // 9. Determinar a maior casa presente
    const quantidadeCasas = posicoesBraco.reduce(
        (maiorCasa, posicao) =>
            Math.max(maiorCasa, posicao.casa),
        0
    );

    // 10. Devolver o objeto final
    return {
        instrumento: instrumento.nome,
        quantidadeCordas: instrumento.quantidadeCordas,
        quantidadeCasas: quantidadeCasas,

        escala: escala === null
            ? null
            : {
                tonica: escala.tonica,
                tipo: escala.tipo
            },

        selecaoDeGraus: [
            ...estadoVisual.selecaoDeGraus.graus
        ],

        posicoes: posicoesVisualizadas
    };
}



/**
 * Renderiza o braço do violão dentro do HTML.
 * Recebe os dados produzidos por
 * criarDadosDoBracoParaVisualizacao().
 */
function renderizarBraco(dadosBraco) {

    // 1. Validar os dados recebidos
    if (
        !dadosBraco ||
        typeof dadosBraco !== "object" ||
        Array.isArray(dadosBraco)
    ) {
        throw new Error(
            "Os dados do braço devem ser informados como um objeto."
        );
    }

    if (!Array.isArray(dadosBraco.posicoes)) {
        throw new Error(
            "Os dados do braço devem possuir um array de posições."
        );
    }

    if (
        !Number.isInteger(dadosBraco.quantidadeCordas) ||
        dadosBraco.quantidadeCordas < 1
    ) {
        throw new Error(
            "A quantidade de cordas é inválida."
        );
    }

    if (
        !Number.isInteger(dadosBraco.quantidadeCasas) ||
        dadosBraco.quantidadeCasas < 0
    ) {
        throw new Error(
            "A quantidade de casas é inválida."
        );
    }

    // 2. Encontrar a área do HTML que receberá o braço
    const areaBraco = document.getElementById(
        "braco-violao"
    );

    if (!areaBraco) {
        throw new Error(
            'O elemento com id "braco-violao" não foi encontrado.'
        );
    }

    // 3. Preparar um fragmento para montar o conteúdo
    const fragmento = document.createDocumentFragment();

    areaBraco.style.setProperty(
        "--quantidade-colunas",
        dadosBraco.quantidadeCasas + 1
    );


    // 4. Criar o cabeçalho com a numeração das casas
    const cabecalhoCasas = document.createElement("div");

    cabecalhoCasas.classList.add("cabecalho-casas");

    const espacoCorda = document.createElement("div");

    espacoCorda.classList.add("identificacao-corda");
    espacoCorda.textContent = "Corda";

    cabecalhoCasas.appendChild(espacoCorda);

    for (
        let casa = 0;
        casa <= dadosBraco.quantidadeCasas;
        casa++
    ) {
        const numeroCasa = document.createElement("div");

        numeroCasa.classList.add("numero-casa");
        numeroCasa.textContent = casa;
        numeroCasa.dataset.casa = casa;

        cabecalhoCasas.appendChild(numeroCasa);
    }

    fragmento.appendChild(cabecalhoCasas);

    // 5. Criar uma linha para cada corda
    // A ordem visual começa na sexta corda e termina na primeira.
    for (
        let corda = 1;
        corda <= dadosBraco.quantidadeCordas;
        corda++
    ) {
        const linhaCorda = document.createElement("div");

        linhaCorda.classList.add("linha-corda");
        linhaCorda.dataset.corda = corda;

        // Identificação da corda
        const identificacaoCorda =
            document.createElement("div");

        identificacaoCorda.classList.add(
            "identificacao-corda"
        );

        identificacaoCorda.textContent = corda;

        linhaCorda.appendChild(identificacaoCorda);

        // Área que contém as posições dessa corda
        const posicoesCorda =
            document.createElement("div");

        posicoesCorda.classList.add("posicoes-corda");

        // Selecionar e ordenar as posições da corda
        const posicoes = dadosBraco.posicoes
            .filter(posicao => posicao.corda === corda)
            .sort((a, b) => a.casa - b.casa);

        // Criar cada posição do braço
        for (const posicao of posicoes) {

            const elementoPosicao =
                document.createElement("div");

            elementoPosicao.classList.add(
                "posicao-braco"
            );

            elementoPosicao.dataset.corda =
                posicao.corda;

            elementoPosicao.dataset.casa =
                posicao.casa;

            // Identificar se a posição pertence à escala
            if (posicao.grau !== null &&
                posicao.grau !== undefined) {

                elementoPosicao.classList.add(
                    "pertence-a-escala"
                );
            }

            // Aplicar a classe visual do grau
            if (posicao.configuracaoVisual) {
                elementoPosicao.classList.add(
                    posicao.configuracaoVisual.classe
                );
            }

            // Aplicar o destaque da seleção
            if (posicao.destacada) {
                elementoPosicao.classList.add(
                    "destacada"
                );
            }

            // Criar o texto da nota
            const textoNota =
                document.createElement("span");

            textoNota.classList.add("texto-nota");
            textoNota.textContent = posicao.nota;

            elementoPosicao.appendChild(textoNota);

            // Mostrar o grau quando a posição estiver destacada
            if (
                posicao.destacada &&
                posicao.grau !== null &&
                posicao.grau !== undefined
            ) {
                const textoGrau =
                    document.createElement("span");

                textoGrau.classList.add("texto-grau");
                textoGrau.textContent = posicao.grau;

                elementoPosicao.appendChild(textoGrau);
            }

            posicoesCorda.appendChild(elementoPosicao);
        }

        linhaCorda.appendChild(posicoesCorda);

        fragmento.appendChild(linhaCorda);
    }

    // 6. Substituir o conteúdo anterior pelo braço atualizado
    areaBraco.replaceChildren(fragmento);
}


// função para renderizar as legendas dos graus
function renderizarLegendaDosGraus() {
    const areaLegenda = document.getElementById("legenda-graus");

    if (!areaLegenda) {
        throw new Error(
            'O elemento com id "legenda-graus" não foi encontrado.'
        );
    }

    const graus = [
        { numero: 1, nome: "Tônica" },
        { numero: 2, nome: "Supertônica" },
        { numero: 3, nome: "Mediante" },
        { numero: 4, nome: "Subdominante" },
        { numero: 5, nome: "Dominante" },
        { numero: 6, nome: "Superdominante" },
        { numero: 7, nome: "Sensível" }
    ];

    const fragmento = document.createDocumentFragment();

    graus.forEach(grau => {
        const item = document.createElement("li");
        item.classList.add(`grau-legenda-${grau.numero}`);

        const marcador = document.createElement("span");
        marcador.classList.add("marcador-grau");
        marcador.classList.add(`grau-${grau.numero}`);
        marcador.textContent = grau.numero;

        const nome = document.createElement("span");
        nome.classList.add("nome-grau");
        nome.textContent = grau.nome;

        item.appendChild(marcador);
        item.appendChild(nome);

        fragmento.appendChild(item);
    });

    areaLegenda.replaceChildren(fragmento);
}
