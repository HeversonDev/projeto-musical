(function () {
    "use strict";

    const rotulosGrausCampo = ["1º grau", "2º grau", "3º grau", "4º grau", "5º grau", "6º grau", "7º grau"];

    function criarElemento(nome, classe, texto) {
        const elemento = document.createElement(nome);
        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function renderizarNivelUm({ campo, tonica, grausSelecionados, alternativas, aoConferir, aoNovoEstudo }) {
        const conteudo = document.getElementById("conteudoExercicio");
        if (!conteudo) throw new Error("A área do exercício não foi encontrada.");
        if (!campo || !Array.isArray(campo.graus) || campo.graus.length !== 7) {
            throw new Error("O campo harmônico precisa conter exatamente sete graus.");
        }
        if (!Array.isArray(alternativas) || alternativas.length !== 10) {
            throw new Error("O exercício precisa receber dez alternativas válidas.");
        }

        const selecionados = new Set(grausSelecionados.map(Number));
        const respostas = new Map();
        const elementosGraus = new Map();
        const botoesAlternativas = new Map();
        let grauSelecionado = null;
        let alternativaSelecionada = null;
        let avaliado = false;

        const cabecalho = criarElemento("header", "cabecalho-rodada");
        const rotulo = criarElemento("span", "ferramenta-label", "NÍVEL 1 · COMPLETAR O CAMPO");
        const titulo = criarElemento("h2", "", `Campo harmônico de ${campo.escala || `${tonica} maior`}`);
        const instrucao = criarElemento("p", "", "Associe uma cifra a cada grau selecionado. Escolha primeiro a lacuna ou a cifra.");
        cabecalho.append(rotulo, titulo, instrucao);

        const mensagem = criarElemento("p", "mensagem-interacao", "Selecione uma lacuna ou uma cifra para começar.");
        mensagem.setAttribute("role", "status");
        mensagem.setAttribute("aria-live", "polite");

        const listaGraus = criarElemento("ol", "lista-graus-campo");
        listaGraus.setAttribute("aria-label", `Graus do campo harmônico de ${tonica} maior`);

        campo.graus.forEach((grauCampo, indice) => {
            const numeroGrau = Number(grauCampo.grau);
            const item = criarElemento("li", "grau-campo");
            item.dataset.grau = String(numeroGrau);

            const rotuloGrau = criarElemento("span", "grau-romano", rotulosGrausCampo[numeroGrau - 1] || `${numeroGrau}º grau`);
            const cifraArea = criarElemento("div", "cifra-grau");

            if (selecionados.has(numeroGrau)) {
                const lacuna = criarElemento("button", "lacuna-acorde pendente", "Escolher acorde");
                lacuna.type = "button";
                lacuna.dataset.grau = String(numeroGrau);
                lacuna.setAttribute("aria-pressed", "false");
                lacuna.setAttribute("aria-label", `Selecionar lacuna do ${numeroGrau}º grau`);
                lacuna.addEventListener("click", () => selecionarGrau(numeroGrau));
                elementosGraus.set(numeroGrau, { item, lacuna, grauCampo });
                cifraArea.appendChild(lacuna);
            } else {
                cifraArea.appendChild(criarElemento("span", "acorde-visivel", grauCampo.acorde.nome));
                elementosGraus.set(numeroGrau, { item, lacuna: null, grauCampo });
            }

            item.append(rotuloGrau, cifraArea);
            listaGraus.appendChild(item);
        });

        const tituloAlternativas = criarElemento("h3", "titulo-alternativas", "Escolha entre as cifras");
        const instrucaoAlternativas = criarElemento("p", "texto-ajuda", "Cada alternativa pode preencher somente um grau.");
        const gradeAlternativas = criarElemento("div", "grade-alternativas");
        gradeAlternativas.setAttribute("role", "group");
        gradeAlternativas.setAttribute("aria-label", "Alternativas de acordes");

        alternativas.forEach(alternativa => {
            const botao = criarElemento("button", "alternativa-acorde", alternativa.cifra);
            botao.type = "button";
            botao.dataset.alternativaId = alternativa.id;
            botao.setAttribute("aria-pressed", "false");
            botao.addEventListener("click", () => selecionarAlternativa(alternativa.id));
            botoesAlternativas.set(alternativa.id, { botao, alternativa });
            gradeAlternativas.appendChild(botao);
        });

        const controles = criarElemento("div", "controles-rodada");
        const botaoLimpar = criarElemento("button", "botao-secundario", "Limpar respostas");
        botaoLimpar.type = "button";
        botaoLimpar.addEventListener("click", limparRespostas);

        const botaoConferir = criarElemento("button", "botao-principal", "Conferir exercício");
        botaoConferir.type = "button";
        botaoConferir.addEventListener("click", conferir);
        controles.append(botaoLimpar, botaoConferir);

        conteudo.replaceChildren(
            cabecalho,
            mensagem,
            listaGraus,
            tituloAlternativas,
            instrucaoAlternativas,
            gradeAlternativas,
            controles
        );

        function selecionarGrau(numeroGrau) {
            if (avaliado) return;

            if (alternativaSelecionada !== null) {
                atribuirAlternativa(numeroGrau, alternativaSelecionada);
                return;
            }

            grauSelecionado = grauSelecionado === numeroGrau ? null : numeroGrau;
            alternativaSelecionada = null;
            atualizarInterface();
            mensagem.textContent = grauSelecionado === null
                ? "Seleção de lacuna cancelada."
                : `Lacuna do ${grauSelecionado}º grau selecionada. Agora escolha uma cifra.`;
        }

        function selecionarAlternativa(id) {
            if (avaliado || !botoesAlternativas.has(id)) return;

            if (grauSelecionado !== null) {
                atribuirAlternativa(grauSelecionado, id);
                return;
            }

            alternativaSelecionada = alternativaSelecionada === id ? null : id;
            atualizarInterface();

            const atribuida = [...respostas.entries()].find(([, respostaId]) => respostaId === id);
            if (alternativaSelecionada === null) {
                mensagem.textContent = "Seleção de cifra cancelada.";
            } else if (atribuida) {
                mensagem.textContent = `Cifra selecionada e atribuída ao ${atribuida[0]}º grau. Escolha outra lacuna para movê-la.`;
            } else {
                mensagem.textContent = "Cifra selecionada. Agora escolha uma lacuna.";
            }
        }

        function atribuirAlternativa(numeroGrau, id) {
            if (!selecionados.has(numeroGrau) || !botoesAlternativas.has(id)) return;

            for (const [grau, respostaId] of respostas.entries()) {
                if (respostaId === id && grau !== numeroGrau) respostas.delete(grau);
            }

            respostas.set(numeroGrau, id);
            grauSelecionado = null;
            alternativaSelecionada = null;
            atualizarInterface();
            mensagem.textContent = `Cifra atribuída ao ${numeroGrau}º grau. ${respostas.size} de ${selecionados.size} lacunas preenchidas.`;
        }

        function atualizarInterface() {
            elementosGraus.forEach((referencias, numeroGrau) => {
                if (!referencias.lacuna) return;
                const id = respostas.get(numeroGrau);
                const alternativa = id ? botoesAlternativas.get(id)?.alternativa : null;
                referencias.lacuna.textContent = alternativa?.cifra ?? "Escolher acorde";
                referencias.lacuna.classList.toggle("preenchida", Boolean(alternativa));
                referencias.lacuna.classList.toggle("pendente", !alternativa);
                referencias.lacuna.classList.toggle("selecionada", grauSelecionado === numeroGrau);
                referencias.lacuna.setAttribute("aria-pressed", String(grauSelecionado === numeroGrau));
                referencias.lacuna.disabled = avaliado;
                referencias.lacuna.setAttribute(
                    "aria-label",
                    alternativa
                        ? `${numeroGrau}º grau, ${alternativa.cifra}. Clique para selecionar ou substituir.`
                        : `Selecionar lacuna do ${numeroGrau}º grau`
                );
            });

            botoesAlternativas.forEach(({ botao, alternativa }, id) => {
                const atribuida = [...respostas.entries()].find(([, respostaId]) => respostaId === id);
                botao.classList.toggle("selecionada", alternativaSelecionada === id);
                botao.classList.toggle("usada", Boolean(atribuida));
                botao.setAttribute("aria-pressed", String(alternativaSelecionada === id));
                botao.setAttribute(
                    "aria-label",
                    atribuida
                        ? `${alternativa.cifra}, atribuída ao ${atribuida[0]}º grau. Selecione para movê-la.`
                        : `Selecionar acorde ${alternativa.cifra}`
                );
                botao.disabled = avaliado;
            });

            botaoLimpar.disabled = avaliado && respostas.size === 0;
            botaoConferir.disabled = avaliado;
        }

        function limparRespostas() {
            respostas.clear();
            grauSelecionado = null;
            alternativaSelecionada = null;
            avaliado = false;
            elementosGraus.forEach(referencias => {
                referencias.item.classList.remove("resposta-correta", "resposta-incorreta");
            });
            botoesAlternativas.forEach(({ botao }) => {
                botao.classList.remove("alternativa-correta", "alternativa-incorreta");
            });
            atualizarInterface();
            mensagem.textContent = "Respostas e seleções limpas. A tonalidade, as lacunas e as alternativas foram mantidas.";
        }

        function conferir() {
            if (avaliado) return;
            const faltantes = [...selecionados].filter(numeroGrau => !respostas.has(numeroGrau));
            if (faltantes.length) {
                const nomes = faltantes.map(numero => rotulosGrausCampo[numero - 1]).join(", ");
                mensagem.textContent = `Preencha ${faltantes.length === 1 ? "o grau" : "os graus"} ${nomes} antes de conferir.`;
                return;
            }

            const retornados = typeof aoConferir === "function" ? aoConferir(new Map(respostas)) : null;
            if (!Array.isArray(retornados)) {
                mensagem.textContent = "Não foi possível conferir esta rodada. As respostas foram mantidas para nova tentativa.";
                return;
            }

            avaliado = true;
            mostrarResultados(retornados);
            atualizarInterface();
        }

        function mostrarResultados(listaResultados) {
            const resultadoEstudo = document.getElementById("resultadoEstudo");
            const conteudoResultado = document.getElementById("conteudoResultado");
            const areaExercicio = document.getElementById("areaExercicio");
            const tituloResultados = criarElemento("h2", "", "Resultado da conferência");
            const listaFeedback = criarElemento("div", "lista-feedback");

            listaResultados.forEach(resultado => {
                const item = elementosGraus.get(resultado.grau);
                if (item) item.item.classList.add(resultado.correta ? "resposta-correta" : "resposta-incorreta");

                const escolha = resultado.escolhida;
                const gabarito = resultado.respostaCorreta;
                const notaFundamental = resultado.itemCampo?.nota ?? gabarito?.fundamental ?? "—";
                const qualidade = resultado.itemCampo?.acorde?.tipo ?? gabarito?.qualidade ?? "—";
                const notasTriade = resultado.itemCampo?.acorde?.notas?.map(nota => nota.cifra).join(" · ") ?? "Não disponíveis";
                const card = criarElemento("article", `feedback-item ${resultado.correta ? "feedback-correto" : "feedback-incorreto"}`);
                const estado = resultado.correta ? "Correto" : "Incorreto";
                card.appendChild(criarElemento("h4", "feedback-titulo", `${rotulosGrausCampo[resultado.grau - 1]} · ${estado}`));
                card.appendChild(criarElemento("p", "", `Sua resposta: ${escolha?.cifra ?? "—"}`));

                if (!resultado.correta) {
                    card.appendChild(criarElemento("p", "", `Resposta correta: ${gabarito?.cifra ?? "—"}`));
                }

                card.appendChild(criarElemento("p", "", `Fundamental: ${notaFundamental} · Qualidade: ${qualidade}`));
                card.appendChild(criarElemento("p", "", `Tríade: ${notasTriade}`));
                card.appendChild(criarElemento(
                    "p",
                    "explicacao-musical",
                    `No campo harmônico de ${tonica} maior, o acorde do ${rotulosGrausCampo[resultado.grau - 1]} ` +
                        `é formado sobre ${notaFundamental} e contém as notas ${notasTriade}.`
                ));
                listaFeedback.appendChild(card);

                if (escolha) {
                    const botaoEscolhido = botoesAlternativas.get(escolha.id)?.botao;
                    botaoEscolhido?.classList.add(resultado.correta ? "alternativa-correta" : "alternativa-incorreta");
                }
                if (gabarito) botoesAlternativas.get(gabarito.id)?.botao.classList.add("alternativa-correta");
            });

            const botaoNovoEstudo = criarElemento("button", "botao-principal", "Novo estudo");
            botaoNovoEstudo.type = "button";
            botaoNovoEstudo.addEventListener("click", () => {
                if (typeof aoNovoEstudo === "function") aoNovoEstudo();
            });
            conteudoResultado.replaceChildren(tituloResultados, listaFeedback, botaoNovoEstudo);
            areaExercicio.hidden = true;
            resultadoEstudo.hidden = false;
        }

        function obterRespostas() {
            return new Map(respostas);
        }

        atualizarInterface();
        return { obterRespostas, limparRespostas, mostrarResultados };
    }

    function renderizarQuizPorAcordeOuGrau({ campo, tonica, grausSelecionados, aoNovoEstudo, nivel }) {
        const conteudo = document.getElementById("conteudoExercicio");
        if (!conteudo) throw new Error("A área do exercício não foi encontrada.");
        if (!campo || !Array.isArray(campo.graus) || campo.graus.length !== 7) {
            throw new Error("O campo harmônico precisa conter exatamente sete graus.");
        }

        const mapaGraus = new Map(campo.graus.map(grau => [Number(grau.grau), grau]));
        const perguntas = grausSelecionados.map(Number);
        if (perguntas.length < 2 || perguntas.some(grau => !mapaGraus.has(grau)) ||
            new Set(perguntas).size !== perguntas.length) {
            throw new Error(`O Nível ${nivel} precisa receber pelo menos dois graus válidos e sem repetição.`);
        }

        for (let indice = perguntas.length - 1; indice > 0; indice--) {
            const aleatorio = Math.floor(Math.random() * (indice + 1));
            [perguntas[indice], perguntas[aleatorio]] = [perguntas[aleatorio], perguntas[indice]];
        }

        const respostas = [];
        let indicePergunta = 0;
        let respostaSelecionada = null;
        let confirmada = false;

        const cabecalho = criarElemento("header", "cabecalho-rodada");
        cabecalho.append(
            criarElemento("span", "ferramenta-label", nivel === 2
                ? "NÍVEL 2 · IDENTIFICAR O GRAU"
                : "NÍVEL 3 · IDENTIFICAR O ACORDE"),
            criarElemento("h2", "", `Campo harmônico de ${campo.escala || `${tonica} maior`}`),
            criarElemento("p", "", nivel === 2
                ? "Identifique a qual grau pertence o acorde apresentado."
                : "Identifique qual acorde corresponde ao grau apresentado.")
        );
        const painelPergunta = criarElemento("section", "pergunta-grau");
        const progresso = criarElemento("p", "progresso-pergunta");
        const enunciado = criarElemento("h3", "", nivel === 2
            ? "A qual grau pertence este acorde?"
            : "Qual acorde corresponde a este grau?");
        const cifra = criarElemento("p", "acorde-pergunta");
        const alternativas = criarElemento("div", "alternativas-grau");
        alternativas.setAttribute("role", "group");
        alternativas.setAttribute("aria-label", "Escolha o grau do acorde");
        const botoes = new Map();

        for (let grau = 1; grau <= 7; grau++) {
            const textoAlternativa = nivel === 2
                ? rotulosGrausCampo[grau - 1]
                : mapaGraus.get(grau).acorde.nome;
            const botao = criarElemento("button", "alternativa-grau", textoAlternativa);
            botao.setAttribute("aria-label", nivel === 2
                ? rotulosGrausCampo[grau - 1]
                : `Acorde ${mapaGraus.get(grau).acorde.nome}`);
            botao.type = "button";
            botao.setAttribute("aria-pressed", "false");
            botao.addEventListener("click", () => {
                if (confirmada) return;
                respostaSelecionada = grau;
                botoes.forEach((item, numero) => {
                    item.classList.toggle("selecionada", numero === grau);
                    item.setAttribute("aria-pressed", String(numero === grau));
                });
                botaoConfirmar.disabled = false;
            });
            botoes.set(grau, botao);
            alternativas.appendChild(botao);
        }

        const feedback = criarElemento("p", "feedback-pergunta");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        const controles = criarElemento("div", "controles-rodada");
        const botaoConfirmar = criarElemento("button", "botao-principal", "Confirmar resposta");
        botaoConfirmar.type = "button";
        botaoConfirmar.disabled = true;
        const botaoAvancar = criarElemento("button", "botao-principal", "Próxima pergunta");
        botaoAvancar.type = "button";
        botaoAvancar.hidden = true;
        controles.append(botaoConfirmar, botaoAvancar);
        painelPergunta.append(progresso, enunciado, cifra, alternativas, feedback, controles);
        conteudo.replaceChildren(cabecalho, painelPergunta);

        function renderizarPergunta() {
            const numeroGrau = perguntas[indicePergunta];
            const itemCampo = mapaGraus.get(numeroGrau);
            progresso.textContent = `Pergunta ${indicePergunta + 1} de ${perguntas.length}`;
            cifra.textContent = nivel === 2 ? itemCampo.acorde.nome : rotulosGrausCampo[numeroGrau - 1];
            respostaSelecionada = null;
            confirmada = false;
            feedback.textContent = "";
            feedback.className = "feedback-pergunta";
            botaoConfirmar.hidden = false;
            botaoConfirmar.disabled = true;
            botaoAvancar.hidden = true;
            botaoAvancar.textContent = indicePergunta === perguntas.length - 1 ? "Ver resultado" : "Próxima pergunta";
            botoes.forEach(botao => {
                botao.disabled = false;
                botao.classList.remove("selecionada", "alternativa-correta", "alternativa-incorreta");
                botao.setAttribute("aria-pressed", "false");
            });
        }

        botaoConfirmar.addEventListener("click", () => {
            if (confirmada || respostaSelecionada === null) return;
            confirmada = true;
            const numeroGrau = perguntas[indicePergunta];
            const itemCampo = mapaGraus.get(numeroGrau);
            const acertou = respostaSelecionada === numeroGrau;
            respostas.push({
                grau: numeroGrau,
                cifra: itemCampo.acorde.nome,
                resposta: respostaSelecionada,
                correta: acertou
            });
            botoes.forEach(botao => { botao.disabled = true; });
            botoes.get(numeroGrau).classList.add("alternativa-correta");
            if (!acertou) botoes.get(respostaSelecionada).classList.add("alternativa-incorreta");
            feedback.classList.add(acertou ? "feedback-correto" : "feedback-incorreto");
            if (nivel === 2) {
                feedback.textContent = acertou
                    ? `Correto! ${itemCampo.acorde.nome} pertence ao ${rotulosGrausCampo[numeroGrau - 1]}.`
                    : `Não foi dessa vez. ${itemCampo.acorde.nome} pertence ao ${rotulosGrausCampo[numeroGrau - 1]}; você respondeu ${rotulosGrausCampo[respostaSelecionada - 1]}.`;
            } else {
                const acordeRespondido = mapaGraus.get(respostaSelecionada).acorde.nome;
                feedback.textContent = acertou
                    ? `Correto! O ${rotulosGrausCampo[numeroGrau - 1]} corresponde a ${itemCampo.acorde.nome}.`
                    : `Não foi dessa vez. O ${rotulosGrausCampo[numeroGrau - 1]} corresponde a ${itemCampo.acorde.nome}; você respondeu ${acordeRespondido}.`;
            }
            botaoConfirmar.hidden = true;
            botaoAvancar.hidden = false;
        });

        botaoAvancar.addEventListener("click", () => {
            if (!confirmada) return;
            indicePergunta++;
            if (indicePergunta < perguntas.length) {
                renderizarPergunta();
                return;
            }
            renderizarResultado();
        });

        function renderizarResultado() {
            const resultadoEstudo = document.getElementById("resultadoEstudo");
            const conteudoResultado = document.getElementById("conteudoResultado");
            const acertos = respostas.filter(resposta => resposta.correta).length;
            const erros = respostas.length - acertos;
            const aproveitamento = Math.round((acertos / respostas.length) * 100);
            const titulo = criarElemento("h2", "", `Resultado do estudo · Nível ${nivel}`);
            const resumo = criarElemento("div", "resumo-nivel-dois");
            resumo.append(
                criarElemento("p", "", `Acertos: ${acertos}`),
                criarElemento("p", "", `Erros: ${erros}`),
                criarElemento("p", "", `Perguntas respondidas: ${respostas.length}`),
                criarElemento("p", "", `Aproveitamento: ${aproveitamento}%`)
            );
            const tituloRevisao = criarElemento("h3", "titulo-revisao", "Revisão das perguntas");
            const listaRevisao = criarElemento("div", "lista-feedback");
            respostas.forEach(resposta => {
                const acordeCorreto = mapaGraus.get(resposta.grau).acorde.nome;
                const respostaUsuario = nivel === 2
                    ? rotulosGrausCampo[resposta.resposta - 1]
                    : mapaGraus.get(resposta.resposta).acorde.nome;
                const elementoCorreto = nivel === 2
                    ? rotulosGrausCampo[resposta.grau - 1]
                    : acordeCorreto;
                const card = criarElemento("article", `feedback-item ${resposta.correta ? "feedback-correto" : "feedback-incorreto"}`);
                card.append(
                    criarElemento("h4", "feedback-titulo", nivel === 2 ? resposta.cifra : rotulosGrausCampo[resposta.grau - 1]),
                    criarElemento("p", "", nivel === 2
                        ? `Grau correto: ${elementoCorreto}`
                        : `Acorde correto: ${elementoCorreto}`),
                    criarElemento("p", "", `Sua resposta: ${respostaUsuario}`),
                    criarElemento("p", "", resposta.correta ? "Correto" : "Incorreto")
                );
                listaRevisao.appendChild(card);
            });
            const botaoNovoEstudo = criarElemento("button", "botao-principal", "Novo estudo");
            botaoNovoEstudo.type = "button";
            botaoNovoEstudo.addEventListener("click", () => {
                if (typeof aoNovoEstudo === "function") aoNovoEstudo();
            });
            conteudoResultado.replaceChildren(titulo, resumo, tituloRevisao, listaRevisao, botaoNovoEstudo);
            document.getElementById("areaExercicio").hidden = true;
            resultadoEstudo.hidden = false;
        }

        renderizarPergunta();
        return { ordemPerguntas: [...perguntas] };
    }

    function renderizarNivelDois(opcoes) {
        return renderizarQuizPorAcordeOuGrau({ ...opcoes, nivel: 2 });
    }

    function renderizarNivelTres(opcoes) {
        return renderizarQuizPorAcordeOuGrau({ ...opcoes, nivel: 3 });
    }

    window.estudoCampoHarmonicoRenderizacao = {
        renderizarNivelUm,
        renderizarNivelDois,
        renderizarNivelTres,
        renderizarCampoHarmonico(campo) {
            const painel = document.getElementById("painelCampo");
            const titulo = document.getElementById("tituloCampo");
            const descricao = document.getElementById("descricaoCampo");
            const corpo = document.getElementById("grausCampo");
            if (!painel || !titulo || !descricao || !corpo) {
                throw new Error("Os elementos de exibição do campo harmônico não foram encontrados.");
            }
            titulo.textContent = campo.escala || `Tonalidade ${campo.tonica}`;
            descricao.textContent = `${campo.quantidadeAcordes} graus gerados pelo motor musical.`;
            corpo.replaceChildren(...campo.graus.map(grau => {
                const linha = document.createElement("tr");
                [
                    `${grau.grau}º grau`, grau.nota, grau.acorde.nome, grau.acorde.tipo,
                    grau.acorde.notas.map(nota => nota.cifra).join(" · "),
                    grau.acorde.funcaoHarmonica || "Não informada"
                ].forEach(valor => {
                    const celula = document.createElement("td");
                    celula.textContent = valor;
                    linha.appendChild(celula);
                });
                return linha;
            }));
            painel.hidden = false;
        }
    };
})();
