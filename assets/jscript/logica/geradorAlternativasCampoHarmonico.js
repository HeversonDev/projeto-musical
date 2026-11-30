(function () {
    "use strict";

    const QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO = 10;
    const TIPOS_DE_ACORDE_VALIDOS_CAMPO = ["maior", "menor", "diminuto", "aumentado"];
    const TONALIDADES_SUPORTADAS_CAMPO = [
        "C", "G", "D", "A", "E", "B", "F#", "C#",
        "F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"
    ];

    function obterIdentidadeMusicalTriade(notasDaTriade) {
        if (!Array.isArray(notasDaTriade) || notasDaTriade.length !== 3) {
            throw new Error("A identidade musical exige uma tríade com exatamente três notas.");
        }

        const classesDeAltura = notasDaTriade.map(nota => {
            if (!Number.isInteger(nota?.posicaoAbsoluta)) {
                throw new Error("Uma nota da tríade não possui posição absoluta válida.");
            }

            return ((nota.posicaoAbsoluta % 12) + 12) % 12;
        });

        return [...classesDeAltura].sort((a, b) => a - b).join("-");
    }

    function embaralharLista(lista, aleatorio) {
        const resultado = [...lista];

        for (let indice = resultado.length - 1; indice > 0; indice--) {
            const valor = aleatorio();
            if (typeof valor !== "number" || valor < 0 || valor >= 1) {
                throw new Error("A fonte aleatória deve retornar um número entre 0 (inclusivo) e 1 (exclusivo).");
            }

            const indiceAleatorio = Math.floor(valor * (indice + 1));
            [resultado[indice], resultado[indiceAleatorio]] =
                [resultado[indiceAleatorio], resultado[indice]];
        }

        return resultado;
    }

    function validarEntradasGerador(tonica, grausSelecionados, quantidade, aleatorio) {
        if (typeof tonica !== "string" || !TONALIDADES_SUPORTADAS_CAMPO.includes(tonica)) {
            throw new Error(`Tonalidade inválida ou não suportada nesta ferramenta: ${tonica ?? "não informada"}.`);
        }

        if (!Array.isArray(grausSelecionados) || grausSelecionados.length === 0) {
            throw new Error("Selecione ao menos um grau entre 1 e 7.");
        }

        if (grausSelecionados.some(grau => !Number.isInteger(grau) || grau < 1 || grau > 7)) {
            throw new Error("Todos os graus devem ser números inteiros entre 1 e 7.");
        }

        if (new Set(grausSelecionados).size !== grausSelecionados.length) {
            throw new Error("A lista de graus não pode conter repetições.");
        }

        if (!Number.isInteger(quantidade) || quantidade < 1) {
            throw new Error("A quantidade de alternativas deve ser um inteiro positivo.");
        }

        if (typeof aleatorio !== "function") {
            throw new Error("A fonte aleatória deve ser uma função.");
        }
    }

    function criarCandidatoValido(notaFundamental, tipoDeAcorde, tipoId) {
        try {
            const acorde = gerarAcorde(criarNotaComOitava(notaFundamental.cifra, 4), tipoDeAcorde);
            const identidadeMusical = obterIdentidadeMusicalTriade(acorde.notas);
            const tipoIdentificado = identificarTipoDeTríade(acorde.notas);

            if (
                acorde.notas.length !== 3 ||
                acorde.notas.some(nota => !notas.some(item => item.cifra === nota.cifra)) ||
                tipoIdentificado.nomeCurto !== tipoDeAcorde.nomeCurto ||
                tipoIdentificado.simbolo !== tipoDeAcorde.simbolo
            ) {
                return null;
            }

            return {
                id: `${notaFundamental.cifra}|${tipoId}`,
                cifra: acorde.nome,
                fundamental: notaFundamental.cifra,
                qualidade: acorde.tipoNomeCurto,
                tipoId,
                notas: acorde.notas,
                identidadeMusical,
                origem: "distrator",
                grausCorretos: []
            };
        } catch (_erro) {
            // Combinações que o motor não consegue grafar não são candidatos.
            return null;
        }
    }

    function criarRespostaCorreta(grauCampo, tipoId) {
        const acorde = grauCampo?.acorde;

        if (
            !acorde ||
            typeof grauCampo.nota !== "string" ||
            typeof acorde.nome !== "string" ||
            typeof acorde.tipo !== "string" ||
            !Array.isArray(acorde.notas) ||
            acorde.notas.length !== 3
        ) {
            throw new Error(`Os dados do acorde do grau ${grauCampo?.grau ?? "desconhecido"} estão incompletos.`);
        }

        if (acorde.nome !== `${grauCampo.nota}${acorde.simbolo ?? ""}`) {
            throw new Error(`A cifra do grau ${grauCampo.grau} não corresponde à fundamental e ao símbolo retornados pelo motor.`);
        }

        if (acorde.notas.some(nota => !notas.some(item => item.cifra === nota?.cifra))) {
            throw new Error(`A tríade do grau ${grauCampo.grau} contém uma grafia ausente do catálogo.`);
        }

        return {
            id: `${grauCampo.nota}|${tipoId}`,
            cifra: acorde.nome,
            fundamental: grauCampo.nota,
            qualidade: acorde.tipo,
            tipoId,
            notas: acorde.notas,
            identidadeMusical: obterIdentidadeMusicalTriade(acorde.notas),
            origem: "correta",
            grausCorretos: [Number(grauCampo.grau)]
        };
    }

    function classificarAcidental(fundamental) {
        const nota = notas.find(item => item.cifra === fundamental);
        return nota?.tipo === "sustenido" || nota?.tipo === "bemol"
            ? nota.tipo
            : "natural";
    }

    function selecionarDistratores(candidatos, quantidade, aleatorio) {
        const restantes = embaralharLista(candidatos, aleatorio);
        const escolhidos = [];
        const contagemQualidades = new Map();
        const contagemAcidentais = new Map();

        while (escolhidos.length < quantidade && restantes.length > 0) {
            let menorPontuacao = Infinity;
            let indicesMelhores = [];

            restantes.forEach((candidato, indice) => {
                const tipoAcidental = classificarAcidental(candidato.fundamental);
                const pontuacao =
                    (contagemQualidades.get(candidato.qualidade) ?? 0) +
                    (contagemAcidentais.get(tipoAcidental) ?? 0);

                if (pontuacao < menorPontuacao) {
                    menorPontuacao = pontuacao;
                    indicesMelhores = [indice];
                } else if (pontuacao === menorPontuacao) {
                    indicesMelhores.push(indice);
                }
            });

            const sorteio = aleatorio();
            if (typeof sorteio !== "number" || sorteio < 0 || sorteio >= 1) {
                throw new Error("A fonte aleatória deve retornar um número entre 0 (inclusivo) e 1 (exclusivo).");
            }

            const indiceEscolhidoNoEmpate = Math.floor(sorteio * indicesMelhores.length);
            const indiceReal = indicesMelhores[indiceEscolhidoNoEmpate];
            const [candidato] = restantes.splice(indiceReal, 1);
            const tipoAcidental = classificarAcidental(candidato.fundamental);

            escolhidos.push(candidato);
            contagemQualidades.set(candidato.qualidade, (contagemQualidades.get(candidato.qualidade) ?? 0) + 1);
            contagemAcidentais.set(tipoAcidental, (contagemAcidentais.get(tipoAcidental) ?? 0) + 1);
        }

        return escolhidos;
    }

    function gerarAlternativasCampoHarmonico(
        tonica,
        grausSelecionados,
        quantidade = QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO,
        aleatorio = Math.random
    ) {
        validarEntradasGerador(tonica, grausSelecionados, quantidade, aleatorio);

        let campoHarmonico;
        try {
            const escala = gerarEscala(tonica, tiposDeEscala.maior);
            campoHarmonico = gerarCampoHarmonico(escala);
        } catch (erro) {
            return {
                possivel: false,
                tonica,
                quantidadeSolicitada: quantidade,
                alternativas: [],
                corretas: [],
                distratores: [],
                quantidadeValidaEncontrada: 0,
                motivo: `O motor não conseguiu gerar o campo harmônico: ${erro.message}`
            };
        }

        if (!Array.isArray(campoHarmonico?.graus) || campoHarmonico.graus.length !== 7) {
            return {
                possivel: false,
                tonica,
                quantidadeSolicitada: quantidade,
                alternativas: [],
                corretas: [],
                distratores: [],
                quantidadeValidaEncontrada: 0,
                motivo: "O motor não retornou exatamente sete graus para o campo harmônico."
            };
        }

        const tiposDisponiveis = typeof tiposDeAcorde === "undefined" ? null : tiposDeAcorde;
        if (!tiposDisponiveis || !Array.isArray(notas)) {
            return {
                possivel: false,
                tonica,
                quantidadeSolicitada: quantidade,
                alternativas: [],
                corretas: [],
                distratores: [],
                quantidadeValidaEncontrada: 0,
                motivo: "O catálogo de notas ou tipos de acorde do motor não está disponível."
            };
        }

        let corretas;
        try {
            corretas = grausSelecionados.map(numeroGrau => {
                const grauCampo = campoHarmonico.graus.find(grau => Number(grau.grau) === numeroGrau);
                if (!grauCampo) {
                    throw new Error(`O motor não retornou o grau selecionado ${numeroGrau}.`);
                }

                const tipoId = TIPOS_DE_ACORDE_VALIDOS_CAMPO.find(chave =>
                    tiposDisponiveis[chave]?.nomeCurto === grauCampo.acorde?.tipo &&
                    tiposDisponiveis[chave]?.simbolo === grauCampo.acorde?.simbolo
                );

                if (!tipoId) {
                    throw new Error(`A qualidade do grau ${numeroGrau} não corresponde a um tipo de acorde catalogado.`);
                }

                return criarRespostaCorreta(grauCampo, tipoId);
            });
        } catch (erro) {
            return {
                possivel: false,
                tonica,
                grausSelecionados: [...grausSelecionados],
                quantidadeSolicitada: quantidade,
                alternativas: [],
                corretas: [],
                distratores: [],
                quantidadeValidaEncontrada: 0,
                motivo: `Os dados do motor para as respostas corretas estão incompletos ou inconsistentes: ${erro.message}`
            };
        }

        const identidadesCorretas = new Set(corretas.map(item => item.identidadeMusical));
        if (identidadesCorretas.size !== corretas.length) {
            return {
                possivel: false,
                tonica,
                quantidadeSolicitada: quantidade,
                alternativas: corretas,
                corretas,
                distratores: [],
                quantidadeValidaEncontrada: corretas.length,
                motivo: "Dois graus selecionados geraram tríades musicalmente equivalentes; não é seguro apresentá-las como respostas distintas."
            };
        }

        if (corretas.length > quantidade) {
            return {
                possivel: false,
                tonica,
                grausSelecionados: [...grausSelecionados],
                quantidadeSolicitada: quantidade,
                alternativas: corretas,
                corretas,
                distratores: [],
                quantidadeValidaEncontrada: corretas.length,
                motivo: `A quantidade solicitada (${quantidade}) é menor que as ${corretas.length} respostas corretas obrigatórias.`
            };
        }

        const idsCorretos = new Set(corretas.map(item => item.id));
        const identidadesExcluidas = new Set(identidadesCorretas);
        const candidatosPorIdentidade = new Map();

        notas.forEach(notaFundamental => {
            TIPOS_DE_ACORDE_VALIDOS_CAMPO.forEach(tipoId => {
                const definicao = tiposDisponiveis[tipoId];
                if (!definicao) return;

                const candidato = criarCandidatoValido(notaFundamental, definicao, tipoId);
                if (!candidato || idsCorretos.has(candidato.id) || identidadesExcluidas.has(candidato.identidadeMusical)) {
                    return;
                }

                if (!candidatosPorIdentidade.has(candidato.identidadeMusical)) {
                    candidatosPorIdentidade.set(candidato.identidadeMusical, candidato);
                }
            });
        });

        const quantidadeDistratores = Math.max(0, quantidade - corretas.length);
        const todosDistratoresValidos = [...candidatosPorIdentidade.values()];
        const distratores = selecionarDistratores(
            todosDistratoresValidos,
            Math.min(quantidadeDistratores, todosDistratoresValidos.length),
            aleatorio
        );
        const alternativas = embaralharLista([...corretas, ...distratores], aleatorio);
        const possivel = alternativas.length === quantidade;

        return {
            possivel,
            tonica,
            grausSelecionados: [...grausSelecionados],
            quantidadeSolicitada: quantidade,
            alternativas,
            corretas,
            distratores,
            quantidadeValidaEncontrada: corretas.length + todosDistratoresValidos.length,
            motivo: possivel
                ? null
                : `O motor e o catálogo forneceram apenas ${alternativas.length} alternativas distintas e não ambíguas para as ${quantidade} solicitadas.`,
            metadados: {
                identidadeMusical: "classes de altura das três notas, normalizadas módulo 12 e ordenadas; oitavas ignoradas",
                grafiaCorreta: "cifra, qualidade e notas preservadas do acorde retornado pelo campo harmônico",
                idsRespostasCorretas: corretas.map(item => item.id),
                identidadesCorretas: corretas.map(item => item.identidadeMusical),
                candidatosDistratoresDisponiveis: todosDistratoresValidos.length
            }
        };
    }

    function criarGeradorDeterministico(sementeInicial) {
        let semente = sementeInicial >>> 0;
        return function () {
            semente = (1664525 * semente + 1013904223) >>> 0;
            return semente / 4294967296;
        };
    }

    function verificarGeradorAlternativasCampoHarmonico() {
        const tonalidades = ["C", "G", "D", "A", "E", "B", "F#", "C#", "F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"];
        const cenariosGraus = [[1], [5], [1, 5], [1, 2, 3], [1, 3, 5, 7], [1, 2, 3, 4, 5, 6, 7]];
        const resultadosPorTonalidade = [];
        const falhas = [];
        let cenariosAprovados = 0;

        tonalidades.forEach((tonica, indiceTonica) => {
            const cenarios = [];

            cenariosGraus.forEach((graus, indiceCenario) => {
                try {
                    const resultado = gerarAlternativasCampoHarmonico(
                        tonica,
                        graus,
                        QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO,
                        criarGeradorDeterministico((indiceTonica + 1) * 100 + indiceCenario + 1)
                    );

                    const campo = gerarCampoHarmonico(gerarEscala(tonica, tiposDeEscala.maior));
                    const acordesEsperados = graus.map(numero =>
                        campo.graus.find(grau => Number(grau.grau) === numero)
                    );
                    const idsCorretosEsperados = new Set(resultado.corretas.map(item => item.id));
                    const idsCorretosRecebidos = new Set(
                        resultado.alternativas.filter(item => item.origem === "correta").map(item => item.id)
                    );
                    const identidades = resultado.alternativas.map(item => item.identidadeMusical);
                    const cifras = resultado.alternativas.map(item => item.cifra);
                    const idsCorretosSaoEsperados = resultado.corretas.length === graus.length &&
                        acordesEsperados.every(grau => resultado.corretas.some(item =>
                            item.grausCorretos.includes(Number(grau.grau)) &&
                            item.cifra === grau.acorde.nome &&
                            item.fundamental === grau.nota
                        ));
                    const alternativasValidadasPeloMotor = resultado.alternativas.every(item =>
                        Array.isArray(item.notas) &&
                        item.notas.length === 3 &&
                        item.notas.every(nota => notas.some(catalogada => catalogada.cifra === nota.cifra)) &&
                        obterIdentidadeMusicalTriade(item.notas) === item.identidadeMusical
                    );
                    const semDuplicatas = new Set(cifras).size === cifras.length;
                    const semEquivalencias = new Set(identidades).size === identidades.length;
                    const semCorretasOmitidas = [...idsCorretosEsperados].every(id => idsCorretosRecebidos.has(id));
                    const corretasNaoDuplicadasMusicalmente = new Set(resultado.corretas.map(item => item.identidadeMusical)).size === graus.length;
                    const distratoresNaoCorretos = resultado.distratores.every(item =>
                        !resultado.corretas.some(correta => correta.identidadeMusical === item.identidadeMusical)
                    );
                    const aprovado = resultado.possivel &&
                        resultado.alternativas.length === QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO &&
                        idsCorretosSaoEsperados &&
                        alternativasValidadasPeloMotor &&
                        semDuplicatas &&
                        semEquivalencias &&
                        semCorretasOmitidas &&
                        corretasNaoDuplicadasMusicalmente &&
                        distratoresNaoCorretos;

                    const detalhe = {
                        graus: graus.join(","),
                        estado: aprovado ? "Aprovado" : "Falha",
                        alternativas: resultado.alternativas.length,
                        corretas: resultado.corretas.length,
                        distratores: resultado.distratores.length,
                        motivo: resultado.motivo
                    };

                    if (aprovado) {
                        cenariosAprovados++;
                    } else {
                        falhas.push({ tonica, ...detalhe });
                    }

                    cenarios.push(detalhe);
                } catch (erro) {
                    const detalhe = { graus: graus.join(","), estado: "Exceção", motivo: erro.message };
                    falhas.push({ tonica, ...detalhe });
                    cenarios.push(detalhe);
                }
            });

            resultadosPorTonalidade.push({
                tonica,
                cenariosAprovados: cenarios.filter(item => item.estado === "Aprovado").length,
                totalCenarios: cenarios.length,
                detalhes: cenarios
            });
        });

        const casosLimite = [];
        const registrarCasoLimite = (nome, funcao) => {
            try {
                funcao();
                casosLimite.push({ caso: nome, estado: "Falha: entrada aceita" });
                falhas.push({ caso: nome, motivo: "A entrada inválida não foi rejeitada." });
            } catch (erro) {
                casosLimite.push({ caso: nome, estado: "Rejeitado", motivo: erro.message });
            }
        };

        registrarCasoLimite("lista de graus vazia", () => gerarAlternativasCampoHarmonico("C", []));
        registrarCasoLimite("graus repetidos", () => gerarAlternativasCampoHarmonico("C", [1, 1]));
        registrarCasoLimite("grau fora do intervalo", () => gerarAlternativasCampoHarmonico("C", [8]));
        registrarCasoLimite("tonalidade fora do catálogo", () => gerarAlternativasCampoHarmonico("H", [1]));
        registrarCasoLimite("tonalidade catalogada, mas fora da lista suportada", () => gerarAlternativasCampoHarmonico("D#", [1]));
        registrarCasoLimite("quantidade zero", () => gerarAlternativasCampoHarmonico("C", [1], 0));

        try {
            const resultadoAbaixoDoNumeroCorreto = gerarAlternativasCampoHarmonico("C", [1, 5], 1);
            const rejeitou = !resultadoAbaixoDoNumeroCorreto.possivel &&
                resultadoAbaixoDoNumeroCorreto.alternativas.length === 2 &&
                resultadoAbaixoDoNumeroCorreto.motivo.includes("menor que as 2 respostas corretas");
            casosLimite.push({
                caso: "quantidade solicitada menor que as respostas corretas obrigatórias",
                estado: rejeitou ? "Impossível explicitamente" : "Falha",
                alternativasEncontradas: resultadoAbaixoDoNumeroCorreto.alternativas.length,
                motivo: resultadoAbaixoDoNumeroCorreto.motivo
            });
            if (!rejeitou) falhas.push({ caso: "quantidade menor que respostas corretas", motivo: "A impossibilidade não foi relatada corretamente." });
        } catch (erro) {
            casosLimite.push({ caso: "quantidade menor que respostas corretas", estado: "Exceção", motivo: erro.message });
            falhas.push({ caso: "quantidade menor que respostas corretas", motivo: erro.message });
        }

        const funcaoGerarCampoOriginal = gerarCampoHarmonico;
        try {
            gerarCampoHarmonico = () => ({
                tonica: "C",
                graus: Array.from({ length: 7 }, (_, indice) => ({ grau: indice + 1 }))
            });
            const resultadoMotorIncompleto = gerarAlternativasCampoHarmonico("C", [1]);
            const rejeitouMotorIncompleto = !resultadoMotorIncompleto.possivel &&
                resultadoMotorIncompleto.alternativas.length === 0 &&
                Boolean(resultadoMotorIncompleto.motivo);
            casosLimite.push({
                caso: "estrutura incompleta retornada pelo motor (falha simulada de integração)",
                estado: rejeitouMotorIncompleto ? "Rejeitado explicitamente" : "Falha",
                motivo: resultadoMotorIncompleto.motivo
            });
            if (!rejeitouMotorIncompleto) falhas.push({ caso: "motor incompleto", motivo: "O resultado incompleto não foi rejeitado." });
        } catch (erro) {
            casosLimite.push({ caso: "estrutura incompleta retornada pelo motor", estado: "Exceção", motivo: erro.message });
            falhas.push({ caso: "motor incompleto", motivo: erro.message });
        } finally {
            gerarCampoHarmonico = funcaoGerarCampoOriginal;
        }

        let quantidadeMaiorTestada;
        try {
            quantidadeMaiorTestada = gerarAlternativasCampoHarmonico("C", [1], 100, () => 0.5);
            casosLimite.push({
                caso: "quantidade solicitada maior que o catálogo seguro",
                estado: quantidadeMaiorTestada.possivel ? "Possível" : "Impossível explicitamente",
                alternativasEncontradas: quantidadeMaiorTestada.alternativas.length,
                alternativasValidasDisponiveis: quantidadeMaiorTestada.quantidadeValidaEncontrada,
                motivo: quantidadeMaiorTestada.motivo
            });
            if (quantidadeMaiorTestada.possivel || quantidadeMaiorTestada.alternativas.length >= 100) {
                falhas.push({ caso: "quantidade maior que o catálogo seguro", motivo: "O resultado de impossibilidade não foi explícito." });
            }
        } catch (erro) {
            casosLimite.push({ caso: "quantidade solicitada maior que o catálogo seguro", estado: "Exceção", motivo: erro.message });
            falhas.push({ caso: "quantidade maior que o catálogo seguro", motivo: erro.message });
        }

        const verificacaoEnarmonica = verificarParesEnarmonicosCampo();
        if (verificacaoEnarmonica.falhas.length) {
            falhas.push(...verificacaoEnarmonica.falhas);
        }

        const verificacaoRepetibilidade = verificarRepetibilidadeAlternativas();
        if (verificacaoRepetibilidade.falhas.length) {
            falhas.push(...verificacaoRepetibilidade.falhas);
        }

        const resumo = {
            cenariosBasicos: tonalidades.length * cenariosGraus.length,
            cenariosAprovados,
            falhas,
            resultadosPorTonalidade,
            casosLimite,
            verificacaoEnarmonica,
            verificacaoRepetibilidade
        };

        console.group("Verificação automatizada — gerador de alternativas do Campo Harmônico");
        console.table(resultadosPorTonalidade.map(item => ({
            tonalidade: item.tonica,
            cenarios: `${item.cenariosAprovados}/${item.totalCenarios}`,
            resultado: item.cenariosAprovados === item.totalCenarios ? "Aprovada" : "Falha"
        })));
        resultadosPorTonalidade.forEach(item => {
            console.group(`${item.tonica}: ${item.cenariosAprovados}/${item.totalCenarios}`);
            console.table(item.detalhes);
            console.groupEnd();
        });
        console.log("Casos-limite:", casosLimite);
        console.log("Verificação enarmônica:", verificacaoEnarmonica);
        console.log("Verificação com fontes aleatórias variadas:", verificacaoRepetibilidade);
        console.log(`Cenários básicos aprovados: ${cenariosAprovados}/${resumo.cenariosBasicos}`);
        console.log(`Falhas totais (incluindo casos-limite): ${falhas.length}`);
        console.groupEnd();

        return resumo;
    }

    function verificarParesEnarmonicosCampo() {
        const pares = [["C#", "Db"], ["F#", "Gb"], ["B#", "C"], ["E#", "F"], ["Fb", "E"], ["Cb", "B"]];
        const verificacoes = [];
        const falhas = [];

        pares.forEach(([cifraA, cifraB]) => {
            const notaA = notas.find(nota => nota.cifra === cifraA);
            const notaB = notas.find(nota => nota.cifra === cifraB);

            if (!notaA || !notaB) {
                verificacoes.push({ par: `${cifraA}/${cifraB}`, estado: "Não aplicável", motivo: "Uma das grafias não está no catálogo." });
                return;
            }

            const paresDeTipos = [];
            TIPOS_DE_ACORDE_VALIDOS_CAMPO.forEach(tipoId => {
                const tipo = tiposDeAcorde[tipoId];
                const candidatoA = criarCandidatoValido(notaA, tipo, tipoId);
                const candidatoB = criarCandidatoValido(notaB, tipo, tipoId);

                if (candidatoA && candidatoB) {
                    paresDeTipos.push({
                        tipo: tipoId,
                        mesmaIdentidade: candidatoA.identidadeMusical === candidatoB.identidadeMusical,
                        identidadeA: candidatoA.identidadeMusical,
                        identidadeB: candidatoB.identidadeMusical
                    });
                }
            });

            const aplicavel = paresDeTipos.length > 0;
            const correto = paresDeTipos.every(item => item.mesmaIdentidade);
            const verificacao = {
                par: `${cifraA}/${cifraB}`,
                estado: !aplicavel ? "Não aplicável" : correto ? "Equivalência confirmada" : "Falha",
                tiposComparados: paresDeTipos.map(item => item.tipo)
            };

            verificacoes.push(verificacao);
            if (aplicavel && !correto) {
                falhas.push({ caso: `equivalência enarmônica ${cifraA}/${cifraB}`, motivo: "As classes de altura dos acordes não coincidiram." });
            }
        });

        return {
            paresVerificados: verificacoes.filter(item => item.estado === "Equivalência confirmada").length,
            paresNaoAplicaveis: verificacoes.filter(item => item.estado === "Não aplicável").length,
            verificacoes,
            falhas
        };
    }

    function verificarRepetibilidadeAlternativas() {
        const casos = [
            { tonica: "C", graus: [1] },
            { tonica: "F#", graus: [1, 3, 5, 7] },
            { tonica: "Cb", graus: [1, 2, 3, 4, 5, 6, 7] }
        ];
        const falhas = [];
        let execucoes = 0;
        let execucoesAprovadas = 0;
        const assinaturasPorCaso = [];

        casos.forEach((caso, indiceCaso) => {
            const assinaturas = new Set();

            for (let indiceSemente = 1; indiceSemente <= 10; indiceSemente++) {
                execucoes++;
                try {
                    const resultado = gerarAlternativasCampoHarmonico(
                        caso.tonica,
                        caso.graus,
                        QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO,
                        criarGeradorDeterministico(indiceCaso * 1000 + indiceSemente)
                    );
                    const identidades = resultado.alternativas.map(item => item.identidadeMusical);
                    const correto = resultado.possivel &&
                        resultado.alternativas.length === QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO &&
                        resultado.corretas.length === caso.graus.length &&
                        new Set(identidades).size === identidades.length &&
                        resultado.corretas.every(item => resultado.alternativas.some(opcao => opcao.id === item.id));

                    if (correto) {
                        execucoesAprovadas++;
                        assinaturas.add(resultado.alternativas.map(item => item.id).sort().join(";"));
                    } else {
                        falhas.push({ caso: `${caso.tonica} graus ${caso.graus.join(",")}`, semente: indiceSemente, motivo: resultado.motivo ?? "Regras de validade violadas." });
                    }
                } catch (erro) {
                    falhas.push({ caso: `${caso.tonica} graus ${caso.graus.join(",")}`, semente: indiceSemente, motivo: erro.message });
                }
            }

            assinaturasPorCaso.push({
                tonica: caso.tonica,
                graus: caso.graus.join(","),
                conjuntosDistintos: assinaturas.size
            });
        });

        return { execucoes, execucoesAprovadas, assinaturasPorCaso, falhas };
    }

    window.geradorAlternativasCampoHarmonico = {
        quantidadePadrao: QUANTIDADE_PADRAO_ALTERNATIVAS_CAMPO,
        obterIdentidadeMusicalTriade,
        gerarAlternativasCampoHarmonico,
        verificarGeradorAlternativasCampoHarmonico,
        verificarParesEnarmonicosCampo
    };
})();
