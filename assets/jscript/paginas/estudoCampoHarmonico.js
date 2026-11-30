(function () {
    "use strict";

    const tonalidadesEstudoCampoHarmonico = [
        "C", "G", "D", "A", "E", "B", "F#", "C#",
        "F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"
    ];

    const qualidadesConhecidas = ["Maior", "Menor", "Diminuto", "Aumentado"];

    function registrarVerificacao(contagem, estado, mensagem) {
        contagem[estado]++;
        const metodo = estado === "falhas" ? "error" : estado === "avisos" ? "warn" : "log";
        console[metodo](`[${estado === "aprovacoes" ? "OK" : estado === "falhas" ? "FALHA" : "AVISO"}] ${mensagem}`);
    }

    function validarIntegracaoEstudoCampoHarmonico() {
        const contagem = { aprovacoes: 0, falhas: 0, avisos: 0 };
        const resultados = [];
        const catalogoDisponivel = typeof notas !== "undefined" && Array.isArray(notas);

        tonalidadesEstudoCampoHarmonico.forEach(tonica => {
            console.group(`Validação do campo harmônico: ${tonica} maior`);
            const inicio = { ...contagem };
            let campo = null;

            try {
                if (typeof gerarEscala !== "function" || typeof gerarCampoHarmonico !== "function" ||
                    typeof tiposDeEscala === "undefined" || !tiposDeEscala.maior) {
                    throw new Error("As funções ou os dados do motor musical não estão disponíveis.");
                }

                const escala = gerarEscala(tonica, tiposDeEscala.maior);
                registrarVerificacao(contagem, "aprovacoes", `Escala gerada a partir da grafia ${tonica}.`);
                campo = gerarCampoHarmonico(escala);
                registrarVerificacao(contagem, "aprovacoes", "Campo harmônico gerado pelo motor.");
            } catch (erro) {
                registrarVerificacao(contagem, "falhas", `Não foi possível gerar o campo: ${erro.message}`);
            }

            if (campo) {
                if (Array.isArray(campo.graus) && campo.graus.length === 7) {
                    registrarVerificacao(contagem, "aprovacoes", "O campo contém exatamente sete graus.");
                } else {
                    registrarVerificacao(contagem, "falhas", `Esperados sete graus; recebidos ${campo.graus?.length ?? "nenhum"}.`);
                }

                if (campo.quantidadeAcordes === 7 && campo.quantidadeAcordes === campo.graus?.length) {
                    registrarVerificacao(contagem, "aprovacoes", "A quantidade declarada corresponde aos graus retornados.");
                } else {
                    registrarVerificacao(contagem, "falhas", `Quantidade de acordes inconsistente: ${campo.quantidadeAcordes ?? "ausente"}.`);
                }

                if (Array.isArray(campo.graus)) {
                    campo.graus.forEach((grau, indice) => {
                        const numeroEsperado = indice + 1;
                        const acorde = grau?.acorde;
                        const cifraFundamental = grau?.nota;
                        const fundamentalCatalogada = catalogoDisponivel && notas.some(nota => nota.cifra === cifraFundamental);
                        const estruturaGrauValida = Number(grau?.grau) === numeroEsperado &&
                            typeof cifraFundamental === "string" && fundamentalCatalogada && acorde &&
                            acorde.nome === `${cifraFundamental}${acorde.simbolo ?? ""}` &&
                            typeof acorde.tipo === "string" && qualidadesConhecidas.includes(acorde.tipo);

                        registrarVerificacao(
                            contagem,
                            estruturaGrauValida ? "aprovacoes" : "falhas",
                            estruturaGrauValida
                                ? `Grau ${numeroEsperado}: número, fundamental, cifra e qualidade coerentes.`
                                : `Grau ${numeroEsperado}: dados da fundamental, cifra ou qualidade ausentes/inconsistentes.`
                        );

                        const triadeValida = Array.isArray(acorde?.notas) && acorde.notas.length === 3 &&
                            acorde.notas.every(nota => typeof nota?.cifra === "string" &&
                                (!catalogoDisponivel || notas.some(item => item.cifra === nota.cifra)));
                        registrarVerificacao(
                            contagem,
                            triadeValida ? "aprovacoes" : "falhas",
                            triadeValida
                                ? `Grau ${numeroEsperado}: tríade com três cifras catalogadas.`
                                : `Grau ${numeroEsperado}: tríade ausente, incompleta ou não catalogada.`
                        );

                        const possuiFuncao = typeof acorde?.funcaoHarmonica === "string" && acorde.funcaoHarmonica.length > 0;
                        registrarVerificacao(
                            contagem,
                            possuiFuncao ? "aprovacoes" : "avisos",
                            possuiFuncao
                                ? `Grau ${numeroEsperado}: função ${acorde.funcaoHarmonica}.`
                                : `Grau ${numeroEsperado}: função harmônica não informada pelo motor.`
                        );
                    });
                }
            }

            const houveFalha = contagem.falhas > inicio.falhas;
            const houveAviso = contagem.avisos > inicio.avisos;
            resultados.push({
                tonica,
                estado: houveFalha ? "Falha" : houveAviso ? "Aviso" : "Aprovada",
                aprovacoes: contagem.aprovacoes - inicio.aprovacoes,
                falhas: contagem.falhas - inicio.falhas,
                avisos: contagem.avisos - inicio.avisos,
                acordes: campo?.graus?.map(grau => grau.acorde?.nome).join(" · ") ?? "—"
            });
            console.groupEnd();
        });

        console.group("Resumo da validação — Estudo de Campo Harmônico");
        console.table(resultados);
        console.log(`Tonalidades aprovadas: ${resultados.filter(item => item.estado === "Aprovada").length}/${resultados.length}`);
        console.log(`Verificações aprovadas: ${contagem.aprovacoes}`);
        console.log(`Falhas: ${contagem.falhas}`);
        console.log(`Avisos: ${contagem.avisos}`);
        console.groupEnd();

        const resumo = {
            tonalidades: resultados.length,
            tonalidadesAprovadas: resultados.filter(item => item.estado === "Aprovada").length,
            aprovacoes: contagem.aprovacoes,
            falhas: contagem.falhas,
            avisos: contagem.avisos,
            resultados
        };
        const mensagem = document.getElementById("mensagemValidacao");
        if (mensagem) {
            mensagem.textContent = `Validação: ${resumo.tonalidadesAprovadas}/${resumo.tonalidades} tonalidades aprovadas; ` +
                `${resumo.aprovacoes} verificações aprovadas, ${resumo.falhas} falhas e ${resumo.avisos} avisos. Veja o console.`;
        }
        return resumo;
    }

    function inicializarEstudoCampoHarmonico() {
        const seletorTonalidade = document.getElementById("seletorTonalidade");
        const campoTonalidade = document.getElementById("campoTonalidade");
        const botaoSelecionarTodos = document.getElementById("selecionarTodosGraus");
        const botaoIniciar = document.getElementById("iniciarEstudo");
        const mensagemConfiguracao = document.getElementById("mensagemConfiguracao");
        const areaExercicio = document.getElementById("areaExercicio");
        const conteudoExercicio = document.getElementById("conteudoExercicio");
        const configuracaoEstudo = document.getElementById("configuracaoEstudo");
        const resultadoEstudo = document.getElementById("resultadoEstudo");
        const conteudoResultado = document.getElementById("conteudoResultado");
        const botaoValidar = document.getElementById("validarIntegracao");

        const obrigatorios = [seletorTonalidade, campoTonalidade, botaoSelecionarTodos,
            botaoIniciar, mensagemConfiguracao, areaExercicio, conteudoExercicio,
            configuracaoEstudo, resultadoEstudo, conteudoResultado];
        if (obrigatorios.some(elemento => !elemento)) {
            console.error("Estudo de Campo Harmônico: elementos obrigatórios não encontrados.");
            return;
        }

        let apiRodada = null;

        tonalidadesEstudoCampoHarmonico.forEach(tonica => {
            const opcao = document.createElement("option");
            opcao.value = tonica;
            opcao.textContent = `${tonica} maior`;
            seletorTonalidade.appendChild(opcao);
        });

        function obterGrausSelecionados() {
            return Array.from(document.querySelectorAll('input[name="grausEstudo"]:checked'))
                .map(caixa => Number(caixa.value));
        }

        function atualizarModoTonalidade() {
            const modo = document.querySelector('input[name="modoTonalidade"]:checked')?.value;
            campoTonalidade.hidden = modo === "aleatoria";
            marcarConfiguracaoAlterada();
        }

        function atualizarBotaoSelecionarTodos() {
            const caixas = Array.from(document.querySelectorAll('input[name="grausEstudo"]'));
            const todosSelecionados = caixas.length > 0 && caixas.every(caixa => caixa.checked);
            botaoSelecionarTodos.textContent = todosSelecionados ? "Desmarcar todos" : "Selecionar todos";
            botaoSelecionarTodos.setAttribute("aria-pressed", String(todosSelecionados));
        }

        function marcarConfiguracaoAlterada() {
            if (apiRodada) {
                mensagemConfiguracao.textContent = "Configuração alterada. A rodada atual permanece igual; inicie um novo exercício para aplicar as mudanças.";
                mensagemConfiguracao.hidden = false;
            }
        }

        function mostrarMensagem(texto) {
            mensagemConfiguracao.textContent = texto;
            mensagemConfiguracao.hidden = false;
        }

        function iniciarExercicio() {
            const modo = document.querySelector('input[name="modoTonalidade"]:checked')?.value;
            const nivel = Number(document.querySelector('input[name="nivelEstudo"]:checked')?.value);
            const grausSelecionados = obterGrausSelecionados();

            if (![1, 2, 3].includes(nivel)) {
                mostrarMensagem("Selecione um nível de estudo válido.");
                return;
            }

            if (!Array.isArray(grausSelecionados) || grausSelecionados.length === 0) {
                if (nivel >= 2) {
                    mostrarMensagem(`Para iniciar o Nível ${nivel}, selecione pelo menos dois graus.`);
                    return;
                }
                mostrarMensagem("Selecione pelo menos um grau para iniciar o exercício.");
                return;
            }

            if (nivel >= 2 && grausSelecionados.length < 2) {
                mostrarMensagem(`Para iniciar o Nível ${nivel}, selecione pelo menos dois graus.`);
                return;
            }

            if (grausSelecionados.some(grau => !Number.isInteger(grau) || grau < 1 || grau > 7) ||
                new Set(grausSelecionados).size !== grausSelecionados.length) {
                mostrarMensagem("A seleção de graus está inválida. Revise os graus marcados e tente novamente.");
                return;
            }

            if (!["especifica", "aleatoria"].includes(modo)) {
                mostrarMensagem("Selecione um modo de tonalidade válido.");
                return;
            }

            let tonica = modo === "especifica" ? seletorTonalidade.value : null;
            if (modo === "especifica" && !tonalidadesEstudoCampoHarmonico.includes(tonica)) {
                mostrarMensagem("Selecione uma das tonalidades disponíveis.");
                return;
            }
            if (modo === "aleatoria") {
                tonica = tonalidadesEstudoCampoHarmonico[
                    Math.floor(Math.random() * tonalidadesEstudoCampoHarmonico.length)
                ];
            }

            try {
                const escala = gerarEscala(tonica, tiposDeEscala.maior);
                const campo = gerarCampoHarmonico(escala);

                if (nivel >= 2) {
                    const renderizarNivel = nivel === 2
                        ? window.estudoCampoHarmonicoRenderizacao.renderizarNivelDois
                        : window.estudoCampoHarmonicoRenderizacao.renderizarNivelTres;
                    apiRodada = renderizarNivel({
                        campo,
                        tonica,
                        grausSelecionados,
                        nivel,
                        aoNovoEstudo: voltarParaConfiguracao
                    });
                    configuracaoEstudo.hidden = true;
                    resultadoEstudo.hidden = true;
                    areaExercicio.hidden = false;
                    mensagemConfiguracao.hidden = true;
                    areaExercicio.scrollIntoView?.({ behavior: "smooth", block: "start" });
                    return;
                }

                const geracao = window.geradorAlternativasCampoHarmonico.gerarAlternativasCampoHarmonico(
                    tonica,
                    grausSelecionados
                );

                if (!geracao.possivel) {
                    mostrarMensagem(`Não foi possível iniciar o exercício: ${geracao.motivo}`);
                    return;
                }

                const respostasEsperadas = grausSelecionados.every(numeroGrau => {
                    const doCampo = campo.graus.find(grau => Number(grau.grau) === numeroGrau);
                    return doCampo && geracao.corretas.some(correta =>
                        correta.grausCorretos.includes(numeroGrau) &&
                        correta.cifra === doCampo.acorde.nome &&
                        correta.fundamental === doCampo.nota
                    );
                });

                if (!respostasEsperadas) {
                    mostrarMensagem("O gerador não confirmou todas as respostas do campo harmônico. A rodada não foi iniciada.");
                    return;
                }

                conteudoResultado.replaceChildren();
                apiRodada = window.estudoCampoHarmonicoRenderizacao.renderizarNivelUm({
                    campo,
                    tonica,
                    grausSelecionados,
                    alternativas: geracao.alternativas,
                    aoConferir: respostas => conferirRespostas(campo, geracao, grausSelecionados, respostas),
                    aoNovoEstudo: voltarParaConfiguracao
                });

                configuracaoEstudo.hidden = true;
                resultadoEstudo.hidden = true;
                areaExercicio.hidden = false;
                mensagemConfiguracao.hidden = true;
                areaExercicio.scrollIntoView?.({ behavior: "smooth", block: "start" });
            } catch (erro) {
                mostrarMensagem(`Não foi possível iniciar o exercício: ${erro.message}`);
                console.error("Estudo de Campo Harmônico:", erro);
            }
        }

        function voltarParaConfiguracao() {
            apiRodada = null;
            conteudoExercicio.replaceChildren();
            conteudoResultado.replaceChildren();
            areaExercicio.hidden = true;
            resultadoEstudo.hidden = true;
            configuracaoEstudo.hidden = false;
            mensagemConfiguracao.hidden = true;
            configuracaoEstudo.scrollIntoView?.({ behavior: "smooth", block: "start" });
        }

        function conferirRespostas(campo, geracao, grausSelecionados, respostas) {
            const resultados = grausSelecionados.map(numeroGrau => {
                const itemCampo = campo.graus.find(grau => Number(grau.grau) === numeroGrau);
                const resposta = respostas.get(numeroGrau);
                const escolhida = geracao.alternativas.find(alternativa => alternativa.id === resposta);
                const correta = geracao.corretas.find(alternativa =>
                    alternativa.grausCorretos.includes(numeroGrau)
                );

                return {
                    grau: numeroGrau,
                    correta: Boolean(escolhida && correta && escolhida.id === correta.id),
                    escolhida,
                    respostaCorreta: correta,
                    itemCampo
                };
            });

            return resultados;
        }

        document.querySelectorAll('input[name="modoTonalidade"]').forEach(controle =>
            controle.addEventListener("change", atualizarModoTonalidade)
        );
        document.querySelectorAll('input[name="grausEstudo"]').forEach(controle =>
            controle.addEventListener("change", () => {
                atualizarBotaoSelecionarTodos();
                marcarConfiguracaoAlterada();
            })
        );
        seletorTonalidade.addEventListener("change", marcarConfiguracaoAlterada);

        botaoSelecionarTodos.addEventListener("click", () => {
            const caixas = Array.from(document.querySelectorAll('input[name="grausEstudo"]'));
            const selecionar = !caixas.every(caixa => caixa.checked);
            caixas.forEach(caixa => { caixa.checked = selecionar; });
            atualizarBotaoSelecionarTodos();
            marcarConfiguracaoAlterada();
        });
        botaoIniciar.addEventListener("click", iniciarExercicio);

        atualizarModoTonalidade();
        atualizarBotaoSelecionarTodos();
        window.validarIntegracaoEstudoCampoHarmonico = validarIntegracaoEstudoCampoHarmonico;
        if (botaoValidar) botaoValidar.addEventListener("click", validarIntegracaoEstudoCampoHarmonico);
        validarIntegracaoEstudoCampoHarmonico();
    }

    document.addEventListener("DOMContentLoaded", inicializarEstudoCampoHarmonico);
})();
