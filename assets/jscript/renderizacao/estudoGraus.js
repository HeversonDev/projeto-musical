
/**
 * Renderização do Estudo de Graus.
 *
 * Responsabilidade:
 * - Montar a tabela da escala.
 * - Exibir os graus selecionados como lacunas.
 * - Mostrar as notas dos graus que não serão estudados.
 */


/**
 * Renderização e interação do Nível 1 — Estudo de Graus.
 */

function renderizarTabelaEstudoGraus(
    escala,
    grausSelecionados,
    notasDisponiveis,
    aoCorrigir
) {
    const conteudo = document.getElementById("conteudoExercicio");

    if (!conteudo) {
        console.error("Área do exercício não encontrada.");
        return;
    }

    if (!escala || !Array.isArray(escala.graus)) {
        console.error("Estrutura da escala inválida.", escala);
        return;
    }

    const graus = escala.graus;
    const grausComLacuna = new Set(
        grausSelecionados.map(Number)
    );

    // Estado da interação.
    const respostas = new Map();
    let grauSelecionado = null;
    let notaSelecionada = null;
    let mensagemInteracao = null;
    let tabela = null;
    let bancoNotas = null;

    const titulo = document.createElement("h2");
    titulo.textContent = `Complete a escala de ${escala.nome}`;

    const instrucao = document.createElement("p");
    instrucao.textContent =
        "Selecione uma lacuna e depois uma nota, ou selecione primeiro a nota.";

    mensagemInteracao = document.createElement("p");
    mensagemInteracao.className = "mensagem-interacao";
    mensagemInteracao.setAttribute("role", "status");
    mensagemInteracao.textContent =
        "Escolha uma nota ou uma lacuna para começar.";

    tabela = document.createElement("table");
    tabela.className = "tabela-estudo-graus";

    const thead = document.createElement("thead");
    const linhaCabecalho = document.createElement("tr");

    const thGrau = document.createElement("th");
    thGrau.scope = "col";
    thGrau.textContent = "Grau";

    const thNota = document.createElement("th");
    thNota.scope = "col";
    thNota.textContent = "Nota";

    linhaCabecalho.append(thGrau, thNota);
    thead.appendChild(linhaCabecalho);

    const tbody = document.createElement("tbody");

    // Guardamos as referências às lacunas para atualizá-las.
    const elementosLacuna = new Map();

    graus.forEach(item => {
        const numeroGrau = Number(item.grau);
        const linha = document.createElement("tr");

        const celulaGrau = document.createElement("td");
        celulaGrau.textContent = `${numeroGrau}º grau`;

        const celulaNota = document.createElement("td");

        if (grausComLacuna.has(numeroGrau)) {
            const botaoLacuna = document.createElement("button");

            botaoLacuna.type = "button";
            botaoLacuna.className = "lacuna-grau";
            botaoLacuna.dataset.grau = numeroGrau;
            botaoLacuna.textContent = "________";
            botaoLacuna.setAttribute(
                "aria-label",
                `Selecionar lacuna do ${numeroGrau}º grau`
            );

            botaoLacuna.addEventListener("click", () => {
                if (notaSelecionada !== null) {
                    atribuirNota(numeroGrau, notaSelecionada);
                    return;
                }

                grauSelecionado =
                    grauSelecionado === numeroGrau
                        ? null
                        : numeroGrau;

                atualizarInterface();
                atualizarMensagem();
            });

            elementosLacuna.set(numeroGrau, botaoLacuna);
            celulaNota.appendChild(botaoLacuna);
        } else {
            const cifra = obterCifra(item.nota);
            celulaNota.textContent = cifra ?? "Nota indisponível";
        }

        linha.append(celulaGrau, celulaNota);
        tbody.appendChild(linha);
    });

    tabela.append(thead, tbody);

    const tituloNotas = document.createElement("h3");
    tituloNotas.textContent = "Notas disponíveis";

    const instrucaoNotas = document.createElement("p");
    instrucaoNotas.textContent =
        "Cada nota pode ser usada uma vez. As notas usadas ficam desabilitadas.";

    bancoNotas = document.createElement("div");
    bancoNotas.className = "banco-notas";

    const botoesNotas = new Map();

    // Cada cifra aparece uma única vez.
    const cifrasUnicas = [
        ...new Set(
            notasDisponiveis
                .map(obterCifra)
                .filter(Boolean)
        )
    ];

    cifrasUnicas.forEach(cifra => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "botao-nota";
        botao.textContent = cifra;
        botao.dataset.nota = cifra;

        botao.addEventListener("click", () => {
            if (botao.disabled) {
                return;
            }

            // Se uma lacuna já foi escolhida, preencher diretamente.
            if (grauSelecionado !== null) {
                atribuirNota(grauSelecionado, cifra);
                return;
            }

            // Caso contrário, guardar a nota para escolher a lacuna depois.
            notaSelecionada =
                notaSelecionada === cifra ? null : cifra;

            atualizarInterface();
            atualizarMensagem();
        });

        botoesNotas.set(cifra, botao);
        bancoNotas.appendChild(botao);
    });

    const botaoLimpar = document.createElement("button");
    botaoLimpar.type = "button";
    botaoLimpar.className = "botao-secundario";
    botaoLimpar.textContent = "Limpar respostas";

    botaoLimpar.addEventListener("click", () => {
        respostas.clear();
        grauSelecionado = null;
        notaSelecionada = null;

        atualizarInterface();

        mensagemInteracao.textContent =
            "Respostas apagadas. Você pode começar novamente.";
    });

    
    const botaoCorrigir = document.createElement("button");

    botaoCorrigir.type = "button";
    botaoCorrigir.className = "botao-principal";
    botaoCorrigir.textContent = "Corrigir respostas";



    botaoCorrigir.addEventListener("click", () => {

        console.log("Clique em Corrigir respostas detectado.");

        const lacunasRestantes =
            grausComLacuna.size - respostas.size;

        console.log("Total de lacunas:", grausComLacuna.size);
        console.log("Respostas preenchidas:", respostas.size);
        console.log("Lacunas restantes:", lacunasRestantes);

        if (lacunasRestantes > 0) {
            mensagemInteracao.textContent =
                lacunasRestantes === 1
                    ? "Falta preencher 1 lacuna antes de corrigir."
                    : `Faltam preencher ${lacunasRestantes} lacunas antes de corrigir.`;

            mensagemInteracao.hidden = false;
            mensagemInteracao.style.display = "block";

            // Reinicia a animação caso o usuário clique novamente.
            mensagemInteracao.classList.remove("alerta-lacunas");
            void mensagemInteracao.offsetWidth;
            mensagemInteracao.classList.add("alerta-lacunas");

            // Leva o início do exercício para a área visível.
            const inicioExercicio = document.getElementById("conteudoExercicio");

            inicioExercicio.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            return;
        }
        if (typeof aoCorrigir === "function") {
            aoCorrigir(
                Object.fromEntries(respostas),
                escala,
                [...grausComLacuna]
            );
        } else {
            console.error("A função de correção não foi fornecida.");
        }

    });




    conteudo.replaceChildren(
        titulo,
        instrucao,
        mensagemInteracao,
        tabela,
        tituloNotas,
        instrucaoNotas,
        bancoNotas,
        botaoLimpar,
        botaoCorrigir
    );

    function atribuirNota(numeroGrau, cifra) {
        const botaoNota = botoesNotas.get(cifra);

        if (!botaoNota || botaoNota.disabled) {
            mensagemInteracao.textContent =
                "Essa nota já está sendo usada em outra lacuna.";
            return;
        }

        if (!grausComLacuna.has(numeroGrau)) {
            return;
        }

        // Substituir a resposta libera a nota que estava nessa lacuna.
        respostas.set(numeroGrau, cifra);

        grauSelecionado = null;
        notaSelecionada = null;

        atualizarInterface();
        atualizarMensagem();
    }

    function atualizarInterface() {
        elementosLacuna.forEach((botao, numeroGrau) => {
            const resposta = respostas.get(numeroGrau);

            botao.textContent = resposta ?? "________";
            botao.classList.toggle(
                "selecionado",
                grauSelecionado === numeroGrau
            );

            botao.setAttribute(
                "aria-pressed",
                String(grauSelecionado === numeroGrau)
            );

            botao.setAttribute(
                "aria-label",
                resposta
                    ? `${numeroGrau}º grau, nota ${resposta}. Clique para selecionar essa lacuna.`
                    : `Selecionar lacuna do ${numeroGrau}º grau`
            );
        });

        botoesNotas.forEach((botao, cifra) => {
            const notaEmUso = [...respostas.values()].includes(cifra);

            botao.disabled = notaEmUso;

            botao.classList.toggle(
                "selecionado",
                notaSelecionada === cifra
            );

            botao.setAttribute(
                "aria-pressed",
                String(notaSelecionada === cifra)
            );
        });
    }

    function atualizarMensagem() {
        if (grauSelecionado !== null) {
            mensagemInteracao.textContent =
                `Lacuna do ${grauSelecionado}º grau selecionada. Agora escolha uma nota.`;
        } else if (notaSelecionada !== null) {
            mensagemInteracao.textContent =
                `Nota ${notaSelecionada} selecionada. Agora escolha uma lacuna.`;
        } else {
            mensagemInteracao.textContent =
                `${respostas.size} de ${grausComLacuna.size} lacunas preenchidas. Você pode alterar as respostas.`;
        }
    }

    function obterCifra(nota) {
        if (typeof nota === "string") {
            return nota;
        }

        return nota?.cifra ?? null;
    }

    // Retornar o estado será útil na etapa de correção.
    return {
        obterRespostas: () => new Map(respostas),
        obterGrausSelecionados: () => [...grausComLacuna],
        obterEscala: () => escala
    };
}




/**
 * Renderização do Nível 2 — Identificar o grau.
 *
 * Exibe uma nota e permite escolher seu grau
 * entre alternativas clicáveis.
 */
function renderizarPerguntaIdentificarGrau(
    escala,
    grausSelecionados,
    aoResponder
) {
    const conteudo = document.getElementById("conteudoExercicio");

    if (!conteudo) {
        console.error("Área do exercício não encontrada.");
        return;
    }

    if (!escala || !Array.isArray(escala.graus)) {
        console.error("Estrutura da escala inválida.", escala);
        return;
    }

    const grausDisponiveis = escala.graus.filter(item =>
        grausSelecionados.includes(Number(item.grau))
    );

    if (grausDisponiveis.length === 0) {
        console.error("Nenhum grau foi selecionado para o exercício.");
        return;
    }

    // Embaralha as perguntas para não apresentar sempre a mesma ordem.
    const perguntas = [...grausDisponiveis].sort(
        () => Math.random() - 0.5
    );

    let indicePergunta = 0;
    let acertos = 0;
    let respondida = false;

    const historicoRespostas = [];

    const titulo = document.createElement("h2");
    titulo.textContent = `Identifique os graus da escala de ${escala.nome}`;

    const instrucao = document.createElement("p");
    instrucao.textContent =
        "Observe a nota e selecione o grau correspondente.";

    const progresso = document.createElement("p");
    progresso.className = "mensagem-interacao";

    const pergunta = document.createElement("section");
    pergunta.className = "pergunta-grau";

    const textoNota = document.createElement("p");
    textoNota.textContent = "Qual é o grau desta nota?";

    const notaApresentada = document.createElement("div");
    notaApresentada.className = "nota-apresentada";

    const alternativas = document.createElement("div");
    alternativas.className = "alternativas-graus";

    const mensagem = document.createElement("p");
    mensagem.className = "mensagem-interacao";
    mensagem.setAttribute("role", "status");
    mensagem.setAttribute("aria-live", "polite");

    const botaoContinuar = document.createElement("button");
    botaoContinuar.type = "button";
    botaoContinuar.className = "botao-principal";
    botaoContinuar.textContent = "Próxima pergunta";
    botaoContinuar.hidden = true;

    pergunta.append(
        textoNota,
        notaApresentada,
        alternativas,
        mensagem,
        botaoContinuar
    );

    conteudo.replaceChildren(titulo, instrucao, progresso, pergunta);

    function obterCifra(nota) {
        if (typeof nota === "string") {
            return nota;
        }

        return nota?.cifra ?? "Nota indisponível";
    }

    function mostrarPergunta() {
        respondida = false;

        const item = perguntas[indicePergunta];
        const numeroCorreto = Number(item.grau);

        progresso.textContent =
            `Pergunta ${indicePergunta + 1} de ${perguntas.length}`;

        notaApresentada.textContent = obterCifra(item.nota);
        notaApresentada.setAttribute("aria-label", `Nota ${obterCifra(item.nota)}`);

        mensagem.textContent = "";
        botaoContinuar.hidden = true;
        alternativas.replaceChildren();

        // As alternativas são sempre os sete graus.
        for (let numeroGrau = 1; numeroGrau <= 7; numeroGrau++) {
            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "botao-alternativa-grau";
            botao.textContent = `${numeroGrau}º grau`;

            botao.addEventListener("click", () => {
                if (respondida) {
                    return;
                }

                respondida = true;

                const correto = numeroGrau === numeroCorreto;

                historicoRespostas.push({
                    nota: obterCifra(item.nota),
                    grauCorreto: numeroCorreto,
                    respostaEscolhida: numeroGrau,
                    correto
                });

                if (correto) {
                    acertos++;
                    mensagem.textContent = "Correto! Você identificou o grau.";
                } else {
                    mensagem.textContent =
                        `Não foi dessa vez. A nota ${obterCifra(item.nota)} ` +
                        `é o ${numeroCorreto}º grau.`;
                }

                mensagem.classList.toggle("resposta-correta", correto);
                mensagem.classList.toggle("resposta-incorreta", !correto);

                alternativas.querySelectorAll("button").forEach(botaoAlternativa => {
                    botaoAlternativa.disabled = true;

                    if (
                        Number.parseInt(botaoAlternativa.textContent, 10) ===
                        numeroCorreto
                    ) {
                        botaoAlternativa.classList.add("alternativa-correta");
                    } else if (botaoAlternativa === botao) {
                        botaoAlternativa.classList.add("alternativa-incorreta");
                    }
                });

                botaoContinuar.textContent =
                    indicePergunta === perguntas.length - 1
                        ? "Ver resultado"
                        : "Próxima pergunta";

                botaoContinuar.hidden = false;

                if (typeof aoResponder === "function") {
                    aoResponder({
                        grau: numeroCorreto,
                        nota: obterCifra(item.nota),
                        resposta: numeroGrau,
                        correto
                    });
                }
            });

            alternativas.appendChild(botao);
        }
    }

    botaoContinuar.addEventListener("click", () => {
        indicePergunta++;


        if (indicePergunta >= perguntas.length) {
            const percentual = Math.round(
                (acertos / perguntas.length) * 100
            );

            const areaExercicio = document.getElementById("areaExercicio");
            const resultadoEstudo = document.getElementById("resultadoEstudo");
            const conteudoResultado = document.getElementById("conteudoResultado");
            const configuracaoEstudo = document.getElementById("configuracaoEstudo");

            if (!areaExercicio || !resultadoEstudo || !conteudoResultado || !configuracaoEstudo) {
                console.error("Elementos da área de resultado não encontrados.");
                return;
            }

            const tituloResultado = document.createElement("h2");
            tituloResultado.textContent = "Resultado do exercício";

            const resumo = document.createElement("p");
            resumo.textContent =
                `Você acertou ${acertos} de ${perguntas.length} perguntas.`;

            const aproveitamento = document.createElement("p");
            aproveitamento.textContent = `Aproveitamento: ${percentual}%`;

            const tituloRevisao = document.createElement("h3");
            tituloRevisao.textContent = "Revisão das respostas";
            tituloRevisao.className = "titulo-revisao";

            const tabelaRevisao = document.createElement("table");
            tabelaRevisao.className = "tabela-revisao";

            const cabecalho = document.createElement("thead");
            const linhaCabecalho = document.createElement("tr");

            [
                "Pergunta",
                "Nota",
                "Grau correto",
                "Sua resposta",
                "Resultado"
            ].forEach(texto => {
                const th = document.createElement("th");
                th.textContent = texto;
                linhaCabecalho.appendChild(th);
            });

            cabecalho.appendChild(linhaCabecalho);

            const corpoTabela = document.createElement("tbody");

            historicoRespostas.forEach((resposta, indice) => {
                const linha = document.createElement("tr");

                const valores = [
                    `${indice + 1}`,
                    resposta.nota,
                    `${resposta.grauCorreto}º grau`,
                    `${resposta.respostaEscolhida}º grau`,
                    resposta.correto ? "Acertou" : "Errou"
                ];

                valores.forEach((valor, coluna) => {
                    const celula = document.createElement("td");
                    celula.textContent = valor;

                    if (coluna === 4) {
                        celula.className = resposta.correto
                            ? "revisao-acerto"
                            : "revisao-erro";
                    }

                    linha.appendChild(celula);
                });

                corpoTabela.appendChild(linha);
            });

            tabelaRevisao.append(cabecalho, corpoTabela);


            const botaoNovoEstudo = document.createElement("button");
            botaoNovoEstudo.type = "button";
            botaoNovoEstudo.className = "botao-principal";
            botaoNovoEstudo.textContent = "Novo estudo";

            botaoNovoEstudo.addEventListener("click", () => {
                resultadoEstudo.hidden = true;
                areaExercicio.hidden = true;
                configuracaoEstudo.hidden = false;

                conteudo.replaceChildren();
                conteudoResultado.replaceChildren();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            });

            conteudoResultado.replaceChildren(
                tituloResultado,
                resumo,
                aproveitamento,
                tituloRevisao,
                tabelaRevisao,
                botaoNovoEstudo
            );;

            areaExercicio.hidden = true;
            resultadoEstudo.hidden = false;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            return;
        }


        mostrarPergunta();
    });

    mostrarPergunta();
}



/**
 * Nível 2 — Identificar a nota.
 *
 * Exibe um grau da escala e pede que o usuário
 * selecione a nota correspondente.
 */
function renderizarPerguntaIdentificarNota(
    escala,
    grausSelecionados
) {
    const conteudo = document.getElementById("conteudoExercicio");

    if (!conteudo) {
        console.error("Área do exercício não encontrada.");
        return;
    }

    if (!escala || !Array.isArray(escala.graus)) {
        console.error("Estrutura da escala inválida.", escala);
        return;
    }

    const perguntas = escala.graus
        .filter(item => grausSelecionados.includes(Number(item.grau)))
        .sort(() => Math.random() - 0.5);

    if (perguntas.length === 0) {
        console.error("Nenhum grau foi selecionado para o exercício.");
        return;
    }

    function obterCifra(nota) {
        if (typeof nota === "string") {
            return nota;
        }

        return nota?.cifra ?? "Nota indisponível";
    }

    // As alternativas são as sete notas da própria escala.
    const notasDisponiveis = [
        ...new Set(escala.graus.map(item => obterCifra(item.nota)))
    ];

    const historicoRespostas = [];
    let indicePergunta = 0;
    let acertos = 0;
    let respondida = false;

    const titulo = document.createElement("h2");
    titulo.textContent = `Identifique as notas da escala de ${escala.nome}`;

    const instrucao = document.createElement("p");
    instrucao.textContent =
        "Veja o grau apresentado e escolha a nota correspondente.";

    const progresso = document.createElement("p");
    progresso.className = "mensagem-interacao";

    const pergunta = document.createElement("section");
    pergunta.className = "pergunta-grau";

    const textoPergunta = document.createElement("p");
    textoPergunta.textContent = "Qual nota corresponde a este grau?";

    const grauApresentado = document.createElement("div");
    grauApresentado.className = "nota-apresentada";

    const alternativas = document.createElement("div");
    alternativas.className = "alternativas-graus";

    const mensagem = document.createElement("p");
    mensagem.className = "mensagem-interacao";
    mensagem.setAttribute("role", "status");
    mensagem.setAttribute("aria-live", "polite");

    const botaoContinuar = document.createElement("button");
    botaoContinuar.type = "button";
    botaoContinuar.className = "botao-principal";
    botaoContinuar.textContent = "Próxima pergunta";
    botaoContinuar.hidden = true;

    pergunta.append(
        textoPergunta,
        grauApresentado,
        alternativas,
        mensagem,
        botaoContinuar
    );

    conteudo.replaceChildren(titulo, instrucao, progresso, pergunta);

    function mostrarPergunta() {
        respondida = false;

        const item = perguntas[indicePergunta];
        const grauCorreto = Number(item.grau);
        const notaCorreta = obterCifra(item.nota);

        progresso.textContent =
            `Pergunta ${indicePergunta + 1} de ${perguntas.length}`;

        grauApresentado.textContent = `${grauCorreto}º grau`;
        grauApresentado.setAttribute(
            "aria-label",
            `${grauCorreto}º grau`
        );

        mensagem.textContent = "";
        mensagem.classList.remove(
            "resposta-correta",
            "resposta-incorreta"
        );

        botaoContinuar.hidden = true;
        alternativas.replaceChildren();

        const opcoesEmbaralhadas = [...notasDisponiveis]
            .sort(() => Math.random() - 0.5);

        opcoesEmbaralhadas.forEach(notaOpcao => {
            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "botao-alternativa-grau";
            botao.textContent = notaOpcao;

            botao.addEventListener("click", () => {
                if (respondida) {
                    return;
                }

                respondida = true;

                const correto = notaOpcao === notaCorreta;

                if (correto) {
                    acertos++;
                    mensagem.textContent = "Correto! Você identificou a nota.";
                } else {
                    mensagem.textContent =
                        `A resposta correta é ${notaCorreta}.`;
                }

                mensagem.classList.toggle("resposta-correta", correto);
                mensagem.classList.toggle("resposta-incorreta", !correto);

                historicoRespostas.push({
                    grau: grauCorreto,
                    notaCorreta,
                    respostaEscolhida: notaOpcao,
                    correto
                });

                alternativas.querySelectorAll("button").forEach(
                    botaoAlternativa => {
                        botaoAlternativa.disabled = true;

                        if (botaoAlternativa.textContent === notaCorreta) {
                            botaoAlternativa.classList.add(
                                "alternativa-correta"
                            );
                        } else if (botaoAlternativa === botao) {
                            botaoAlternativa.classList.add(
                                "alternativa-incorreta"
                            );
                        }
                    }
                );

                botaoContinuar.textContent =
                    indicePergunta === perguntas.length - 1
                        ? "Ver resultado"
                        : "Próxima pergunta";

                botaoContinuar.hidden = false;
            });

            alternativas.appendChild(botao);
        });
    }

    botaoContinuar.addEventListener("click", () => {
        indicePergunta++;

        if (indicePergunta < perguntas.length) {
            mostrarPergunta();
            return;
        }

        const percentual = Math.round(
            (acertos / perguntas.length) * 100
        );

        const areaExercicio = document.getElementById("areaExercicio");
        const resultadoEstudo = document.getElementById("resultadoEstudo");
        const conteudoResultado = document.getElementById("conteudoResultado");
        const configuracaoEstudo = document.getElementById("configuracaoEstudo");

        if (
            !areaExercicio ||
            !resultadoEstudo ||
            !conteudoResultado ||
            !configuracaoEstudo
        ) {
            console.error("Elementos da área de resultado não encontrados.");
            return;
        }

        const tituloResultado = document.createElement("h2");
        tituloResultado.textContent = "Resultado do exercício";

        const resumo = document.createElement("p");
        resumo.textContent =
            `Você acertou ${acertos} de ${perguntas.length} perguntas.`;

        const aproveitamento = document.createElement("p");
        aproveitamento.textContent = `Aproveitamento: ${percentual}%`;

        const tituloRevisao = document.createElement("h3");
        tituloRevisao.textContent = "Revisão das respostas";
        tituloRevisao.className = "titulo-revisao";

        const tabela = document.createElement("table");
        tabela.className = "tabela-revisao";

        const cabecalho = document.createElement("thead");
        const linhaCabecalho = document.createElement("tr");

        ["Pergunta", "Grau", "Nota correta", "Sua resposta", "Resultado"]
            .forEach(texto => {
                const th = document.createElement("th");
                th.textContent = texto;
                linhaCabecalho.appendChild(th);
            });

        cabecalho.appendChild(linhaCabecalho);

        const corpo = document.createElement("tbody");

        historicoRespostas.forEach((resposta, indice) => {
            const linha = document.createElement("tr");

            const valores = [
                `${indice + 1}`,
                `${resposta.grau}º grau`,
                resposta.notaCorreta,
                resposta.respostaEscolhida,
                resposta.correto ? "Acertou" : "Errou"
            ];

            valores.forEach((valor, coluna) => {
                const celula = document.createElement("td");
                celula.textContent = valor;

                if (coluna === 4) {
                    celula.className = resposta.correto
                        ? "revisao-acerto"
                        : "revisao-erro";
                }

                linha.appendChild(celula);
            });

            corpo.appendChild(linha);
        });

        tabela.append(cabecalho, corpo);

        const botaoNovoEstudo = document.createElement("button");
        botaoNovoEstudo.type = "button";
        botaoNovoEstudo.className = "botao-principal";
        botaoNovoEstudo.textContent = "Novo estudo";

        botaoNovoEstudo.addEventListener("click", () => {
            resultadoEstudo.hidden = true;
            areaExercicio.hidden = true;
            configuracaoEstudo.hidden = false;

            conteudo.replaceChildren();
            conteudoResultado.replaceChildren();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        conteudoResultado.replaceChildren(
            tituloResultado,
            resumo,
            aproveitamento,
            tituloRevisao,
            tabela,
            botaoNovoEstudo
        );

        areaExercicio.hidden = true;
        resultadoEstudo.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    mostrarPergunta();
}



/**
 * Nível 2 — Identificar nota e grau.
 *
 * Para cada grau selecionado, cria duas perguntas:
 * 1. Apresenta a nota e pergunta o grau.
 * 2. Apresenta o grau e pergunta a nota.
 */
function renderizarPerguntaIdentificarNotaEGrau(
    escala,
    grausSelecionados
) {
    const conteudo = document.getElementById("conteudoExercicio");

    if (!conteudo) {
        console.error("Área do exercício não encontrada.");
        return;
    }

    if (!escala || !Array.isArray(escala.graus)) {
        console.error("Estrutura da escala inválida.", escala);
        return;
    }

    function obterCifra(nota) {
        if (typeof nota === "string") {
            return nota;
        }

        return nota?.cifra ?? "Nota indisponível";
    }

    const grausDisponiveis = escala.graus.filter(item =>
        grausSelecionados.includes(Number(item.grau))
    );

    if (grausDisponiveis.length === 0) {
        console.error("Nenhum grau foi selecionado para o exercício.");
        return;
    }

    const perguntas = [];

    grausDisponiveis.forEach(item => {
        perguntas.push({
            tipo: "grau",
            grau: Number(item.grau),
            nota: obterCifra(item.nota)
        });

        perguntas.push({
            tipo: "nota",
            grau: Number(item.grau),
            nota: obterCifra(item.nota)
        });
    });

    // Embaralha a ordem das perguntas.
    perguntas.sort(() => Math.random() - 0.5);

    const notasDisponiveis = [
        ...new Set(escala.graus.map(item => obterCifra(item.nota)))
    ];

    const historicoRespostas = [];

    let indicePergunta = 0;
    let acertos = 0;
    let respondida = false;

    const titulo = document.createElement("h2");
    titulo.textContent = `Identifique notas e graus: ${escala.nome}`;

    const instrucao = document.createElement("p");
    instrucao.textContent =
        "Algumas perguntas pedem o grau de uma nota; outras pedem a nota de um grau.";

    const progresso = document.createElement("p");
    progresso.className = "mensagem-interacao";

    const pergunta = document.createElement("section");
    pergunta.className = "pergunta-grau";

    const textoPergunta = document.createElement("p");

    const itemApresentado = document.createElement("div");
    itemApresentado.className = "nota-apresentada";

    const alternativas = document.createElement("div");
    alternativas.className = "alternativas-graus";

    const mensagem = document.createElement("p");
    mensagem.className = "mensagem-interacao";
    mensagem.setAttribute("role", "status");
    mensagem.setAttribute("aria-live", "polite");

    const botaoContinuar = document.createElement("button");
    botaoContinuar.type = "button";
    botaoContinuar.className = "botao-principal";
    botaoContinuar.textContent = "Próxima pergunta";
    botaoContinuar.hidden = true;

    pergunta.append(
        textoPergunta,
        itemApresentado,
        alternativas,
        mensagem,
        botaoContinuar
    );

    conteudo.replaceChildren(titulo, instrucao, progresso, pergunta);

    function mostrarPergunta() {
        respondida = false;

        const item = perguntas[indicePergunta];
        const perguntaSobreGrau = item.tipo === "grau";

        progresso.textContent =
            `Pergunta ${indicePergunta + 1} de ${perguntas.length}`;

        if (perguntaSobreGrau) {
            textoPergunta.textContent =
                "A qual grau da escala esta nota corresponde?";

            itemApresentado.textContent = item.nota;
            itemApresentado.setAttribute("aria-label", `Nota ${item.nota}`);
        } else {
            textoPergunta.textContent =
                "Qual nota corresponde a este grau?";

            itemApresentado.textContent = `${item.grau}º grau`;
            itemApresentado.setAttribute(
                "aria-label",
                `${item.grau}º grau`
            );
        }

        mensagem.textContent = "";
        mensagem.classList.remove(
            "resposta-correta",
            "resposta-incorreta"
        );

        botaoContinuar.hidden = true;
        alternativas.replaceChildren();

        const opcoes = perguntaSobreGrau
            ? [1, 2, 3, 4, 5, 6, 7]
            : [...notasDisponiveis];

        opcoes.sort(() => Math.random() - 0.5);

        opcoes.forEach(opcao => {
            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "botao-alternativa-grau";
            botao.textContent = perguntaSobreGrau
                ? `${opcao}º grau`
                : opcao;

            botao.addEventListener("click", () => {
                if (respondida) {
                    return;
                }

                respondida = true;

                const respostaCorreta = perguntaSobreGrau
                    ? item.grau
                    : item.nota;

                const respostaEscolhida = opcao;

                const correto = perguntaSobreGrau
                    ? respostaEscolhida === respostaCorreta
                    : respostaEscolhida === respostaCorreta;

                if (correto) {
                    acertos++;
                    mensagem.textContent = "Correto!";
                } else if (perguntaSobreGrau) {
                    mensagem.textContent =
                        `A nota ${item.nota} corresponde ao ${item.grau}º grau.`;
                } else {
                    mensagem.textContent =
                        `A nota correta é ${item.nota}, correspondente ao ${item.grau}º grau.`;
                }

                mensagem.classList.toggle("resposta-correta", correto);
                mensagem.classList.toggle("resposta-incorreta", !correto);

                historicoRespostas.push({
                    tipo: item.tipo,
                    nota: item.nota,
                    grau: item.grau,
                    respostaEscolhida: String(respostaEscolhida),
                    respostaCorreta: String(respostaCorreta),
                    correto
                });

                alternativas.querySelectorAll("button").forEach(
                    botaoAlternativa => {
                        botaoAlternativa.disabled = true;

                        const textoCorreto = perguntaSobreGrau
                            ? `${item.grau}º grau`
                            : item.nota;

                        if (botaoAlternativa.textContent === textoCorreto) {
                            botaoAlternativa.classList.add(
                                "alternativa-correta"
                            );
                        } else if (botaoAlternativa === botao) {
                            botaoAlternativa.classList.add(
                                "alternativa-incorreta"
                            );
                        }
                    }
                );

                botaoContinuar.textContent =
                    indicePergunta === perguntas.length - 1
                        ? "Ver resultado"
                        : "Próxima pergunta";

                botaoContinuar.hidden = false;
            });

            alternativas.appendChild(botao);
        });
    }

    botaoContinuar.addEventListener("click", () => {
        indicePergunta++;

        if (indicePergunta < perguntas.length) {
            mostrarPergunta();
            return;
        }

        const percentual = Math.round(
            (acertos / perguntas.length) * 100
        );

        const areaExercicio = document.getElementById("areaExercicio");
        const resultadoEstudo = document.getElementById("resultadoEstudo");
        const conteudoResultado = document.getElementById("conteudoResultado");
        const configuracaoEstudo = document.getElementById("configuracaoEstudo");

        if (
            !areaExercicio ||
            !resultadoEstudo ||
            !conteudoResultado ||
            !configuracaoEstudo
        ) {
            console.error("Elementos da área de resultado não encontrados.");
            return;
        }

        const tituloResultado = document.createElement("h2");
        tituloResultado.textContent = "Resultado do exercício";

        const resumo = document.createElement("p");
        resumo.textContent =
            `Você acertou ${acertos} de ${perguntas.length} perguntas.`;

        const aproveitamento = document.createElement("p");
        aproveitamento.textContent = `Aproveitamento: ${percentual}%`;

        const tituloRevisao = document.createElement("h3");
        tituloRevisao.textContent = "Revisão das respostas";
        tituloRevisao.className = "titulo-revisao";

        const tabela = document.createElement("table");
        tabela.className = "tabela-revisao";

        const cabecalho = document.createElement("thead");
        const linhaCabecalho = document.createElement("tr");

        [
            "Pergunta",
            "O que foi apresentado",
            "Resposta correta",
            "Sua resposta",
            "Resultado"
        ].forEach(texto => {
            const th = document.createElement("th");
            th.textContent = texto;
            linhaCabecalho.appendChild(th);
        });

        cabecalho.appendChild(linhaCabecalho);

        const corpo = document.createElement("tbody");

        historicoRespostas.forEach((resposta, indice) => {
            const linha = document.createElement("tr");

            const perguntaApresentada = resposta.tipo === "grau"
                ? `Nota ${resposta.nota}`
                : `${resposta.grau}º grau`;

            const respostaCorreta = resposta.tipo === "grau"
                ? `${resposta.grau}º grau`
                : resposta.nota;

            const valores = [
                `${indice + 1}`,
                perguntaApresentada,
                respostaCorreta,
                resposta.respostaEscolhida,
                resposta.correto ? "Acertou" : "Errou"
            ];

            valores.forEach((valor, coluna) => {
                const celula = document.createElement("td");
                celula.textContent = valor;

                if (coluna === 4) {
                    celula.className = resposta.correto
                        ? "revisao-acerto"
                        : "revisao-erro";
                }

                linha.appendChild(celula);
            });

            corpo.appendChild(linha);
        });

        tabela.append(cabecalho, corpo);

        const botaoNovoEstudo = document.createElement("button");
        botaoNovoEstudo.type = "button";
        botaoNovoEstudo.className = "botao-principal";
        botaoNovoEstudo.textContent = "Novo estudo";

        botaoNovoEstudo.addEventListener("click", () => {
            resultadoEstudo.hidden = true;
            areaExercicio.hidden = true;
            configuracaoEstudo.hidden = false;

            conteudo.replaceChildren();
            conteudoResultado.replaceChildren();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        conteudoResultado.replaceChildren(
            tituloResultado,
            resumo,
            aproveitamento,
            tituloRevisao,
            tabela,
            botaoNovoEstudo
        );

        areaExercicio.hidden = true;
        resultadoEstudo.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    mostrarPergunta();
}
