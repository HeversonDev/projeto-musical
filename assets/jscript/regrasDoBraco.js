// função para aclcular notas no braço do violão

function calcularNotaDoBraco(
    corda,
    casa,
    notaEsperada = null
) {

    if (!Number.isInteger(corda)) {
        throw new Error(
            "A corda deve ser um número inteiro."
        );
    }

    if (
        corda < 1 ||
        corda > instrumentos.violao.quantidadeCordas
    ) {
        throw new Error(
            `A corda "${corda}" não existe no violão.`
        );
    }

    if (!Number.isInteger(casa)) {
        throw new Error(
            "A casa deve ser um número inteiro."
        );
    }

    if (casa < 0) {
        throw new Error(
            "A casa não pode ser menor que zero."
        );
    }

    const afinacao =
        instrumentos.violao.afinacao.find(
            item => item.corda === corda
        );

    if (!afinacao) {
        throw new Error(
            `A afinação da corda "${corda}" não foi encontrada.`
        );
    }

    const notaInicial =
        criarNotaComOitava(
            afinacao.nota,
            afinacao.oitava
        );

    const posicaoAbsoluta =
        notaInicial.posicaoAbsoluta + casa;

    const posicaoCromatica =
        ((posicaoAbsoluta % 12) + 12) % 12;

    let notaEncontrada;

    if (notaEsperada) {

        const notaEsperadaEncontrada =
            notas.find(
                nota =>
                    nota.cifra === notaEsperada
            );

        if (!notaEsperadaEncontrada) {
            throw new Error(
                `A nota esperada "${notaEsperada}" não existe no catálogo de notas.`
            );
        }

        if (
            notaEsperadaEncontrada.posicaoCromatica !==
            posicaoCromatica
        ) {
            throw new Error(
                `A nota "${notaEsperada}" não corresponde à posição cromática da casa "${casa}".`
            );
        }

        notaEncontrada =
            notaEsperadaEncontrada;

    } else {

        const notasPossiveis =
            notas.filter(
                nota =>
                    nota.posicaoCromatica ===
                    posicaoCromatica
            );

        if (notasPossiveis.length === 0) {
            throw new Error(
                `Não foi encontrada uma nota para a posição cromática "${posicaoCromatica}".`
            );
        }

        if (notasPossiveis.length > 1) {
            return {
                corda,
                casa,
                posicaoAbsoluta,
                posicaoCromatica,
                notasPossiveis: notasPossiveis.map(
                    nota => nota.cifra
                )
            };
        }

        notaEncontrada =
            notasPossiveis[0];
    }

    const oitava =
        Math.floor(posicaoAbsoluta / 12);

    return criarNotaComOitava(
        notaEncontrada.cifra,
        oitava
    );
}

// função para encontrar notas no braço do violão

function encontrarNotasDaEscalaNoBraco(
    escala,
    quantidadeCasas
) {

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.graus)) {
        throw new Error(
            "A escala deve possuir um array de graus."
        );
    }

    if (!Number.isInteger(quantidadeCasas)) {
        throw new Error(
            "A quantidade de casas deve ser um número inteiro."
        );
    }

    if (quantidadeCasas < 0) {
        throw new Error(
            "A quantidade de casas não pode ser menor que zero."
        );
    }

    const resultado = [];

    escala.graus.forEach(grau => {

        const notaDaEscala =
            notas.find(
                nota =>
                    nota.cifra === grau.nota
            );

        if (!notaDaEscala) {
            throw new Error(
                `A nota "${grau.nota}" da escala não foi encontrada.`
            );
        }

        resultado.push({
            grau: grau.grau,
            nota: grau.nota,
            intervalo: grau.intervalo,
            ocorrencias: []
        });
    });

    for (
        let corda = 6;
        corda >= 1;
        corda--
    ) {

        for (
            let casa = 0;
            casa <= quantidadeCasas;
            casa++
        ) {

            const posicao =
                calcularNotaDoBraco(
                    corda,
                    casa
                );

            let notaEncontrada =
                null;

            if (posicao.notasPossiveis) {

                notaEncontrada =
                    posicao.notasPossiveis.find(
                        cifra =>
                            escala.graus.some(
                                grau =>
                                    grau.nota === cifra
                            )
                    );

            } else {

                notaEncontrada =
                    posicao.cifra;

            }

            if (!notaEncontrada) {
                continue;
            }

            const grauEncontrado =
                escala.graus.find(
                    grau =>
                        grau.nota === notaEncontrada
                );

            if (!grauEncontrado) {
                continue;
            }

            const ocorrencia = {
                corda,
                casa,
                nota: notaEncontrada,
                grau: grauEncontrado.grau,
                intervalo: grauEncontrado.intervalo
            };

            const grupo =
                resultado.find(
                    item =>
                        item.grau ===
                        grauEncontrado.grau
                );

            grupo.ocorrencias.push(
                ocorrencia
            );
        }
    }

    return resultado;
}


// função para percorrer obraço e gerar as posições

function gerarPosicoesDaEscalaNoBraco(
    escala,
    quantidadeCasas
) {

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.graus)) {
        throw new Error(
            "A escala deve possuir um array de graus."
        );
    }

    if (!Number.isInteger(quantidadeCasas)) {
        throw new Error(
            "A quantidade de casas deve ser um número inteiro."
        );
    }

    if (quantidadeCasas < 0) {
        throw new Error(
            "A quantidade de casas não pode ser menor que zero."
        );
    }

    const posicoes = [];

    for (
        let corda = 6;
        corda >= 1;
        corda--
    ) {

        for (
            let casa = 0;
            casa <= quantidadeCasas;
            casa++
        ) {

            const posicao =
                calcularNotaDoBraco(
                    corda,
                    casa
                );

            let notaEncontrada = null;

            if (posicao.notasPossiveis) {

                notaEncontrada =
                    posicao.notasPossiveis.find(
                        cifra =>
                            escala.graus.some(
                                grau =>
                                    grau.nota === cifra
                            )
                    );

            } else {

                notaEncontrada =
                    posicao.cifra;
            }

            if (!notaEncontrada) {
                continue;
            }

            const grauEncontrado =
                escala.graus.find(
                    grau =>
                        grau.nota === notaEncontrada
                );

            if (!grauEncontrado) {
                continue;
            }

            const notaFinal =
                calcularNotaDoBraco(
                    corda,
                    casa,
                    notaEncontrada
                );

            posicoes.push({

                corda: corda,

                casa: casa,

                nota: notaFinal.cifra,

                oitava: notaFinal.oitava,

                posicaoAbsoluta:
                    notaFinal.posicaoAbsoluta,

                grau:
                    grauEncontrado.grau,

                intervalo:
                    grauEncontrado.intervalo

            });
        }
    }

    return posicoes;
}


// função para notas padrões do braço
function obterNotaPadraoDoBraco(posicaoCromatica) {

    const grupo =
        cromatica[posicaoCromatica];

    if (!grupo) {
        throw new Error(
            `A posição cromática "${posicaoCromatica}" não existe.`
        );
    }

    return grupo[0];
}

// função para gerar as posições das notas no braço
function gerarPosicoesDoBraco(
    quantidadeCasas
) {

    if (!Number.isInteger(quantidadeCasas)) {
        throw new Error(
            "A quantidade de casas deve ser um número inteiro."
        );
    }

    if (quantidadeCasas < 0) {
        throw new Error(
            "A quantidade de casas não pode ser menor que zero."
        );
    }

    const posicoes = [];

    for (
        let corda = 6;
        corda >= 1;
        corda--
    ) {

        for (
            let casa = 0;
            casa <= quantidadeCasas;
            casa++
        ) {

            const posicao =
                calcularNotaDoBraco(
                    corda,
                    casa
                );

            let posicaoCromatica;

            if (posicao.notasPossiveis) {

                const primeiraNota =
                    notas.find(
                        nota =>
                            nota.cifra ===
                            posicao.notasPossiveis[0]
                    );

                posicaoCromatica =
                    primeiraNota.posicaoCromatica;

            } else {

                const nota =
                    notas.find(
                        nota =>
                            nota.cifra ===
                            posicao.cifra
                    );

                posicaoCromatica =
                    nota.posicaoCromatica;
            }

            const notaPadrao =
                obterNotaPadraoDoBraco(
                    posicaoCromatica
                );

            const notaCompleta =
                calcularNotaDoBraco(
                    corda,
                    casa,
                    notaPadrao
                );

            posicoes.push({

                corda: corda,

                casa: casa,

                nota: notaCompleta.cifra,

                oitava: notaCompleta.oitava,

                posicaoAbsoluta:
                    notaCompleta.posicaoAbsoluta

            });
        }
    }

    return posicoes;
}

// função para determinar a grafia correta das notas no braço
function obterGrafiaDasNotasParaEscala(
    escala
) {

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.graus)) {
        throw new Error(
            "A escala deve possuir um array de graus."
        );
    }

    const grafias =
        Array(12).fill(null);

    escala.graus.forEach(
        grau => {

            const nota =
                notas.find(
                    nota =>
                        nota.cifra === grau.nota
                );

            if (!nota) {
                throw new Error(
                    `A nota "${grau.nota}" da escala não foi encontrada no catálogo de notas.`
                );
            }

            grafias[
                nota.posicaoCromatica
            ] = {

                posicaoCromatica:
                    nota.posicaoCromatica,

                cifra:
                    nota.cifra,

                grau:
                    grau.grau,

                intervalo:
                    grau.intervalo

            };
        }
    );

    return grafias;
}

// função para aplicar a grafia correta no braço
function aplicarGrafiaDaEscalaAoBraco(
    posicoesBraco,
    escala
) {

    if (!Array.isArray(posicoesBraco)) {
        throw new Error(
            "As posições do braço devem ser informadas em um array."
        );
    }

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.graus)) {
        throw new Error(
            "A escala deve possuir um array de graus."
        );
    }

    const grafias =
        obterGrafiaDasNotasParaEscala(
            escala
        );

    return posicoesBraco.map(
        posicao => {

            const posicaoCromatica =
                ((posicao.posicaoAbsoluta % 12) + 12) % 12;

            const informacaoEscala =
                grafias[posicaoCromatica];

            if (!informacaoEscala) {

                return {
                    ...posicao,

                    grau: null,

                    intervalo: null
                };
            }

            return {
                ...posicao,

                nota:
                    informacaoEscala.cifra,

                grau:
                    informacaoEscala.grau,

                intervalo:
                    informacaoEscala.intervalo
            };
        }
    );
}


