// função para calccular corretamente a posição das notas

function calcularPosicaoAbsoluta(nota, oitava) {

    let posicao = (oitava * 12) + nota.posicaoCromatica;

    // Cb → B da oitava anterior
    if (nota.cifra === "Cb") {
        posicao -= 12;
    }

    // B# → C da próxima oitava
    if (nota.cifra === "B#") {
        posicao += 12;
    }

    return posicao;
}


// função para calcular a posição diatonica 

function calcularPosicaoDiatonica(nota) {

    const indiceLetra =
        ordemLetras.indexOf(nota.letra);

    if (indiceLetra === -1) {
        throw new Error(
            `A letra "${nota.letra}" não existe na ordem diatônica.`
        );
    }

    return (
        nota.oitava * 7
    ) + indiceLetra;
}



// função para permitir notas maiores que uma oitava


function criarNotaComOitava(cifra, oitava) {

    const nota = notas.find(nota => nota.cifra === cifra);

    if (!nota) {
        throw new Error(`Nota "${cifra}" não encontrada.`);
    }

    if (!Number.isInteger(oitava)) {
        throw new Error(`A oitava "${oitava}" deve ser um número inteiro.`);
    }

    return {
        cifra: nota.cifra,
        letra: nota.letra,
        nome: nota.nome,
        posicaoCromatica: nota.posicaoCromatica,
        tipo: nota.tipo,
        sustenido: nota.sustenido ?? null,
        bemol: nota.bemol ?? null,
        oitava: oitava,

        posicaoAbsoluta: calcularPosicaoAbsoluta(nota, oitava)
    };
}

// ordem das letras

const ordemLetras = [
    "C", "D", "E", "F", "G", "A", "B"
];


//função para encontrar a nota com base na letra e ordem cromatica

function encontrarNotaPorLetraECromatica(
    letra,
    posicaoCromatica
) {

    const notaEncontrada =
        notas.find(
            nota =>
                nota.letra === letra &&
                nota.posicaoCromatica === posicaoCromatica
        );

    if (!notaEncontrada) {
        throw new Error(
            `Não existe uma grafia cadastrada para a letra "${letra}" na posição cromática "${posicaoCromatica}".`
        );
    }

    return notaEncontrada;
}


// função para calcular os intervalos

function calcularIntervalo(notaInicial, notaFinal) {

    // =========================
    // 1. VALIDAÇÕES
    // =========================

    if (!notaInicial || !notaFinal) {
        throw new Error("As duas notas são obrigatórias.");
    }

    if (
        typeof notaInicial.posicaoAbsoluta !== "number" ||
        typeof notaFinal.posicaoAbsoluta !== "number"
    ) {
        throw new Error(
            "As notas precisam ser criadas com criarNotaComOitava()."
        );
    }


    // =========================
    // 2. DISTÂNCIA CROMÁTICA
    // =========================

    const semitons =
        notaFinal.posicaoAbsoluta -
        notaInicial.posicaoAbsoluta;


    if (semitons < 0) {
        throw new Error(
            "Por enquanto, calcularIntervalo() trabalha apenas com intervalos ascendentes."
        );
    }


    // =========================
    // 3. DISTÂNCIA DIATÔNICA
    // =========================

    const posicaoDiatonicaInicial =
    calcularPosicaoDiatonica(notaInicial);

    const posicaoDiatonicaFinal =
    calcularPosicaoDiatonica(notaFinal);


    /*
        O +1 acontece porque:

        C → C = 1ª
        C → D = 2ª
        C → E = 3ª
        C → F = 4ª
        etc.
    */

    const numero =
        posicaoDiatonicaFinal -
        posicaoDiatonicaInicial +
        1;


    // =========================
    // 4. GRAU SIMPLES
    // =========================

    const grauSimples =
        ((numero - 1) % 7) + 1;


    // =========================
    // 5. OITAVAS DO INTERVALO
    // =========================

    const quantidadeDeOitavas =
        Math.floor((numero - 1) / 7);


    // =========================
    // 6. SEMITONS BASE
    // =========================

    const semitonsBase = {
        1: 0,
        2: 2,
        3: 4,
        4: 5,
        5: 7,
        6: 9,
        7: 11
    };


    const semitonsEsperados =
        semitonsBase[grauSimples] +
        (quantidadeDeOitavas * 12);


    // =========================
    // 7. DIFERENÇA DE SEMITONS
    // =========================

    const diferenca =
        semitons - semitonsEsperados;


    // =========================
    // 8. QUALIDADE
    // =========================

    let qualidade;
    let abreviacaoQualidade;


    const intervalosJustos = [1, 4, 5];


    if (intervalosJustos.includes(grauSimples)) {

        if (diferenca === 0) {
            qualidade = "justo";
            abreviacaoQualidade = "J";

        } else if (diferenca === 1) {
            qualidade = "aumentado";
            abreviacaoQualidade = "A";

        } else if (diferenca === -1) {
            qualidade = "diminuto";
            abreviacaoQualidade = "d";

        } else if (diferenca === 2) {
            qualidade = "duplamente aumentado";
            abreviacaoQualidade = "AA";

        } else if (diferenca === -2) {
            qualidade = "duplamente diminuto";
            abreviacaoQualidade = "dd";

        } else {
            throw new Error(
                "Qualidade de intervalo fora da tabela suportada."
            );
        }

    } else {

        if (diferenca === 0) {
            qualidade = "maior";
            abreviacaoQualidade = "M";

        } else if (diferenca === -1) {
            qualidade = "menor";
            abreviacaoQualidade = "m";

        } else if (diferenca === 1) {
            qualidade = "aumentado";
            abreviacaoQualidade = "A";

        } else if (diferenca === -2) {
            qualidade = "diminuto";
            abreviacaoQualidade = "d";

        } else if (diferenca === 2) {
            qualidade = "duplamente aumentado";
            abreviacaoQualidade = "AA";

        } else {
            throw new Error(
                "Qualidade de intervalo fora da tabela suportada."
            );
        }
    }


    // =========================
    // 9. NOME DO INTERVALO
    // =========================

    const nomesGraus = {
        1: "uníssono",
        2: "segunda",
        3: "terça",
        4: "quarta",
        5: "quinta",
        6: "sexta",
        7: "sétima"
    };


    const nomeGrau = nomesGraus[grauSimples];


    let nome;

    if (numero === 1) {

        nome = qualidade + " " + nomeGrau;

    } else {

        const nomeNumero = numero + "ª";

        nome = qualidade + " " + nomeNumero;
    }


    // =========================
    // 10. RETORNO
    // =========================

    return {

        notaInicial: notaInicial.cifra,
        notaFinal: notaFinal.cifra,

        semitons: semitons,

        numero: numero,

        grauSimples: grauSimples,

        qualidade: qualidade,

        abreviacao: numero + abreviacaoQualidade,

        nome: nome,

        diferencaSemitons: diferenca,

        semitonsEsperados: semitonsEsperados,

        intervaloSimples: {
            numero: grauSimples,
            qualidade: qualidade,
            abreviacao: grauSimples + abreviacaoQualidade,
            nome: qualidade + " " + nomeGrau
        }
    };
}






// função para calcular as notas com base nos intervaos

function calcularNotaPorIntervalo(notaInicial, intervalo) {

    if (!notaInicial || typeof notaInicial !== "object") {
        throw new Error(
            "A nota inicial deve ser um objeto de nota com oitava."
        );
    }

    if (typeof intervalo !== "string") {
        throw new Error(
            "O intervalo deve ser uma string."
        );
    }


    // =========================================================
    // 1. INTERPRETAR O INTERVALO
    // =========================================================

    const correspondencia =
        intervalo.match(/^(\d+)(AA|dd|A|d|M|m|J)$/);

    if (!correspondencia) {
        throw new Error(
            `Intervalo "${intervalo}" inválido.`
        );
    }

    const numero =
        Number(correspondencia[1]);

    const qualidade =
        correspondencia[2];


    // =========================================================
    // 2. VALIDAR O NÚMERO DO INTERVALO
    // =========================================================

    if (numero < 1) {
        throw new Error(
            "O número do intervalo deve ser maior ou igual a 1."
        );
    }


    // =========================================================
    // 3. DESCOBRIR O GRAU SIMPLES
    // =========================================================

    const grauSimples =
        ((numero - 1) % 7) + 1;

    const quantidadeOitavas =
        Math.floor((numero - 1) / 7);


    // =========================================================
    // 4. VALIDAR A QUALIDADE
    // =========================================================

    const intervalosPerfeitos = [1, 4, 5];
    const intervalosMaiores = [2, 3, 6, 7];

    const ehPerfeito =
        intervalosPerfeitos.includes(grauSimples);

    const ehMaior =
        intervalosMaiores.includes(grauSimples);


    if (
        ehPerfeito &&
        !["J", "d", "A", "dd", "AA"].includes(qualidade)
    ) {
        throw new Error(
            `A qualidade "${qualidade}" não é válida para o intervalo ${grauSimples}.`
        );
    }


    if (
        ehMaior &&
        !["M", "m", "d", "A", "dd", "AA"].includes(qualidade)
    ) {
        throw new Error(
            `A qualidade "${qualidade}" não é válida para o intervalo ${grauSimples}.`
        );
    }


    // =========================================================
    // 5. SEMITONS BASE DO INTERVALO
    // =========================================================

    const semitonsBase = {
        1: 0,
        2: 2,
        3: 4,
        4: 5,
        5: 7,
        6: 9,
        7: 11
    };

    let semitons =
        semitonsBase[grauSimples];


    // =========================================================
    // 6. AJUSTE DA QUALIDADE
    // =========================================================

    const ajustesQualidade = {
        J: 0,
        M: 0,
        m: -1,
        A: 1,
        d: ehPerfeito ? -1 : -2,
        AA: 2,
        dd: ehPerfeito ? -2 : -3
    };

    semitons +=
        ajustesQualidade[qualidade];


    // =========================================================
    // 7. ADICIONAR AS OITAVAS
    // =========================================================

    semitons +=
        quantidadeOitavas * 12;


    // =========================================================
    // 8. POSIÇÃO ABSOLUTA DA NOTA FINAL
    // =========================================================

    const posicaoAbsolutaFinal =
        notaInicial.posicaoAbsoluta + semitons;


    // =========================================================
    // 9. DESCOBRIR A LETRA FINAL
    // =========================================================

    const indiceLetraInicial =
        ordemLetras.indexOf(notaInicial.letra);

    if (indiceLetraInicial === -1) {
        throw new Error(
            `A letra "${notaInicial.letra}" não existe na ordem diatônica.`
        );
    }

    const indiceLetraFinal =
        (
            indiceLetraInicial +
            (numero - 1)
        ) % 7;

    const letraFinal =
        ordemLetras[indiceLetraFinal];


    // =========================================================
    // 10. DESCOBRIR A POSIÇÃO CROMÁTICA FINAL
    // =========================================================

    const posicaoCromaticaFinal =
        ((posicaoAbsolutaFinal % 12) + 12) % 12;


    // =========================================================
    // 11. ENCONTRAR A GRAFIA CORRETA
    // =========================================================

    const notaFinalEncontrada =
        notas.find(nota =>
            nota.letra === letraFinal &&
            nota.posicaoCromatica === posicaoCromaticaFinal
        );

    if (!notaFinalEncontrada) {
        throw new Error(
            `Não existe uma grafia cadastrada para ${letraFinal} com ${posicaoCromaticaFinal} semitons.`
        );
    }


    // =========================================================
    // 12. DESCOBRIR A OITAVA DA GRAFIA
    // =========================================================

    const oitavaAproximada =
        Math.floor(posicaoAbsolutaFinal / 12);

    let oitavaFinal = null;

    for (
        let oitava = oitavaAproximada - 2;
        oitava <= oitavaAproximada + 2;
        oitava++
    ) {

        const posicaoTestada =
            calcularPosicaoAbsoluta(
                notaFinalEncontrada,
                oitava
            );

        if (
            posicaoTestada ===
            posicaoAbsolutaFinal
        ) {
            oitavaFinal = oitava;
            break;
        }
    }


    if (oitavaFinal === null) {
        throw new Error(
            `Não foi possível determinar a oitava correta para ${notaFinalEncontrada.cifra}.`
        );
    }


    // =========================================================
    // 13. CRIAR A NOTA FINAL
    // =========================================================

    return criarNotaComOitava(
        notaFinalEncontrada.cifra,
        oitavaFinal
    );
}







// função para gerar escala de determinada nota e Tipo de escala

function gerarEscala(tonica, tipoDeEscala) {

    // =========================
    // 1. VALIDAÇÕES
    // =========================

    if (typeof tonica !== "string") {
        throw new Error(
            'A tônica deve ser informada como texto. Exemplo: "C".'
        );
    }

    if (!tipoDeEscala) {
        throw new Error(
            "O tipo de escala é obrigatório."
        );
    }


    // =========================
    // 2. ENCONTRAR A TÔNICA
    // =========================

    const notaTonica = notas.find(
        nota => nota.cifra === tonica
    );


    if (!notaTonica) {
        throw new Error(
            `Nota tônica "${tonica}" não encontrada.`
        );
    }


    // =========================
    // 3. VALIDAR A ESTRUTURA
    // =========================

    if (!Array.isArray(tipoDeEscala.intervalos)) {
        throw new Error(
            "O tipo de escala precisa possuir um array de intervalos."
        );
    }


    // =========================
    // 4. CRIAR A TÔNICA
    // =========================

    /*
        Usamos uma oitava de referência.

        Depois podemos tornar a oitava
        configurável.

        Por enquanto:

        C → C4
        G → G4
        Bb → Bb4
        etc.
    */

    const notaInicial =
        criarNotaComOitava(tonica, 4);


    // =========================
    // 5. GERAR AS NOTAS
    // =========================

    const notasDaEscala =
        tipoDeEscala.intervalos.map(
            intervalo => {

                return calcularNotaPorIntervalo(
                    notaInicial,
                    intervalo
                );

            }
        );


    // =========================
    // 6. GERAR OS GRAUS
    // =========================

    const graus = tipoDeEscala.intervalos.map(
        (intervalo, indice) => ({
            grau: indice + 1,
            intervalo,
            nota: notasDaEscala[indice].cifra,
            oitava: notasDaEscala[indice].oitava,
            funcaoGrau: tipoDeEscala.funcoesGraus[indice + 1]
        })
    );

    // =========================
    // 7. RETORNO
    // =========================

    return {

        tonica: notaTonica.cifra,

        nome:
            `${notaTonica.nome} ${tipoDeEscala.nome}`,

        tipo:
            tipoDeEscala.nome,

        quantidadeNotas:
            notasDaEscala.length,

        notas:
            notasDaEscala,

        graus:
            graus

    };
}




// função para gerar acorde


function gerarAcorde(
    notaFundamental,
    tipoDeAcorde
) {

    if (
        !notaFundamental ||
        typeof notaFundamental !== "object"
    ) {
        throw new Error(
            "A nota fundamental deve ser um objeto de nota com oitava."
        );
    }

    if (!tipoDeAcorde) {
        throw new Error(
            "O tipo de acorde deve ser informado."
        );
    }

    if (!Array.isArray(tipoDeAcorde.intervalos)) {
        throw new Error(
            "O tipo de acorde deve possuir um array de intervalos."
        );
    }

    const notasDoAcorde =
        tipoDeAcorde.intervalos.map(
            intervalo =>
                calcularNotaPorIntervalo(
                    notaFundamental,
                    intervalo
                )
        );

    return {
        fundamental: notaFundamental,
        nome: `${notaFundamental.cifra}${tipoDeAcorde.simbolo}`,
        tipo: tipoDeAcorde.nome,
        tipoNomeCurto: tipoDeAcorde.nomeCurto,
        notas: notasDoAcorde
    };
}



// função para identificar o tipo de tríade

function identificarTipoDeTríade(notas) {

    if (!Array.isArray(notas)) {
        throw new Error(
            "As notas da tríade devem ser informadas em um array."
        );
    }

    if (notas.length !== 3) {
        throw new Error(
            "Uma tríade deve possuir exatamente três notas."
        );
    }

    const notaFundamental =
        notas[0];

    const intervaloTerca =
        calcularIntervalo(
            notaFundamental,
            notas[1]
        );

    const intervaloQuinta =
        calcularIntervalo(
            notaFundamental,
            notas[2]
        );

    const estrutura =
        [
            "1J",
            intervaloTerca.abreviacao,
            intervaloQuinta.abreviacao
        ];

    const tipoEncontrado =
        Object.values(tiposDeAcorde).find(
            tipo =>
                tipo.intervalos.length === estrutura.length &&
                tipo.intervalos.every(
                    (intervalo, indice) =>
                        intervalo === estrutura[indice]
                )
        );

    if (!tipoEncontrado) {
        throw new Error(
            `Não foi encontrado um tipo de tríade para a estrutura ${estrutura.join(" - ")}.`
        );
    }

    return tipoEncontrado;
}


// função para gerar a tríade do grau determinado

function gerarTriadeDoGrau(
    escala,
    grau
) {

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.notas)) {
        throw new Error(
            "A escala deve possuir um array de notas."
        );
    }

    if (
        !Number.isInteger(grau) ||
        grau < 1 ||
        grau > escala.notas.length
    ) {
        throw new Error(
            `O grau "${grau}" não é válido para esta escala.`
        );
    }

    const quantidadeNotas =
        escala.notas.length;

    const indiceFundamental =
        grau - 1;

    const indices = [
        indiceFundamental,
        indiceFundamental + 2,
        indiceFundamental + 4
    ];

    return indices.map(
        indice => {

            const indiceEscala =
                indice % quantidadeNotas;

            const quantidadeOitavas =
                Math.floor(
                    indice / quantidadeNotas
                );

            const nota =
                escala.notas[indiceEscala];

            return criarNotaComOitava(
                nota.cifra,
                nota.oitava + quantidadeOitavas
            );
        }
    );
}


// funções harmonicas da escala maior

const funcoesHarmonicasMaior = {
    1: "Tônica",
    2: "Subdominante",
    3: "Tônica",
    4: "Subdominante",
    5: "Dominante",
    6: "Tônica",
    7: "Dominante"
};




// função para gerar campo de triades 

function gerarCampoDeTriades(escala) {

    if (!escala || typeof escala !== "object") {
        throw new Error(
            "A escala deve ser um objeto de escala."
        );
    }

    if (!Array.isArray(escala.notas)) {
        throw new Error(
            "A escala deve possuir um array de notas."
        );
    }

    if (!Array.isArray(escala.graus)) {
        throw new Error(
            "A escala deve possuir um array de graus."
        );
    }

    const campoDeTriades =
        escala.graus.map(grauEscala => {

            const grau =
                grauEscala.grau;

            const notasDaTriade =
                gerarTriadeDoGrau(
                    escala,
                    grau
                );

            const tipoDeAcorde =
                identificarTipoDeTríade(
                    notasDaTriade
                );

            const acorde =
                gerarAcorde(
                    notasDaTriade[0],
                    tipoDeAcorde
                );

            return {
                grau: grauEscala.grau,
                nota: grauEscala.nota,
                intervalo: grauEscala.intervalo,
                oitava: grauEscala.oitava,
                funcaoGrau: grauEscala.funcaoGrau,

                acorde: {
                    nome: acorde.nome,
                    tipo: acorde.tipoNomeCurto,
                    simbolo: tipoDeAcorde.simbolo,
                    funcaoHarmonica:
                        funcoesHarmonicasMaior[grau],
                    notas: acorde.notas
                }
            };
        });

    return {
        tonica: escala.tonica,
        escala: escala.nome,
        quantidadeAcordes: campoDeTriades.length,
        graus: campoDeTriades
    };
}


// função para gerar campo harmonico

function gerarCampoHarmonico(escala) {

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

    const campoDeTriades =
        gerarCampoDeTriades(escala);

    return {
        tonica: escala.tonica,
        escala: escala.nome,
        tipo: escala.tipo,
        quantidadeAcordes: campoDeTriades.quantidadeAcordes,
        graus: campoDeTriades.graus
    };
}





