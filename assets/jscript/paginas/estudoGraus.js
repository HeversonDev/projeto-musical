
document.addEventListener("DOMContentLoaded", inicializarEstudoGraus);


function inicializarEstudoGraus() {

    const seletorEscala =
        document.getElementById("seletorEscala");

    const campoEscala =
        document.getElementById("campoEscala");

    const configuracaoTipoPergunta =
        document.getElementById("configuracaoTipoPergunta");

    const botaoSelecionarTodos =
        document.getElementById("selecionarTodosGraus");

    const botaoIniciar =
        document.getElementById("iniciarEstudo");

    const mensagemConfiguracao =
        document.getElementById("mensagemConfiguracao");


    // =====================================================
    // 1. VALIDAR ELEMENTOS HTML
    // =====================================================

    const elementosObrigatorios = [
        seletorEscala,
        campoEscala,
        configuracaoTipoPergunta,
        botaoSelecionarTodos,
        botaoIniciar,
        mensagemConfiguracao
    ];

    if (elementosObrigatorios.some(elemento => !elemento)) {
        console.error(
            "Estudo de Graus: um ou mais elementos HTML não foram encontrados."
        );

        return;
    }


    // =====================================================
    // 2. TONALIDADES DISPONÍVEIS
    // =====================================================

    const tonalidades = [
        { cifra: "C", nome: "C maior" },
        { cifra: "G", nome: "G maior" },
        { cifra: "D", nome: "D maior" },
        { cifra: "A", nome: "A maior" },
        { cifra: "E", nome: "E maior" },
        { cifra: "B", nome: "B maior" },
        { cifra: "F#", nome: "F# maior" },
        { cifra: "C#", nome: "C# maior" },

        { cifra: "F", nome: "F maior" },
        { cifra: "Bb", nome: "Bb maior" },
        { cifra: "Eb", nome: "Eb maior" },
        { cifra: "Ab", nome: "Ab maior" },
        { cifra: "Db", nome: "Db maior" },
        { cifra: "Gb", nome: "Gb maior" },
        { cifra: "Cb", nome: "Cb maior" }
    ];


    // =====================================================
    // 3. PREENCHER O SELETOR
    // =====================================================

    function preencherSeletorEscala() {

        const grupoSustenidos =
            document.createElement("optgroup");

        grupoSustenidos.label = "Tonalidades com sustenidos";


        const grupoNaturais =
            document.createElement("optgroup");

        grupoNaturais.label = "Tonalidades naturais";


        const grupoBemols =
            document.createElement("optgroup");

        grupoBemols.label = "Tonalidades com bemóis";


        const cifrasNaturais = ["C", "G", "D", "A", "E", "B", "F"];


        tonalidades.forEach(tonalidade => {

            const opcao =
                document.createElement("option");

            opcao.value = tonalidade.cifra;
            opcao.textContent = tonalidade.nome;


            if (["F#", "C#"].includes(tonalidade.cifra)) {

                grupoSustenidos.appendChild(opcao);

            } else if (cifrasNaturais.includes(tonalidade.cifra)) {

                grupoNaturais.appendChild(opcao);

            } else {

                grupoBemols.appendChild(opcao);

            }

        });


        seletorEscala.replaceChildren(
            criarOpcaoInicial(),
            grupoNaturais,
            grupoSustenidos,
            grupoBemols
        );

    }


    function criarOpcaoInicial() {

        const opcao =
            document.createElement("option");

        opcao.value = "";
        opcao.textContent = "Selecione uma escala";

        return opcao;
    }


    // =====================================================
    // 4. ALTERNAR MODO DE ESTUDO
    // =====================================================

    function atualizarModoEstudo() {

        const modoSelecionado =
            document.querySelector(
                'input[name="modoEstudo"]:checked'
            )?.value;


        campoEscala.hidden =
            modoSelecionado === "aleatoria";


        limparMensagem();

    }


    // =====================================================
    // 5. ALTERNAR NÍVEL DE DIFICULDADE
    // =====================================================

    function atualizarNivelEstudo() {

        const nivelSelecionado =
            document.querySelector(
                'input[name="nivelEstudo"]:checked'
            )?.value;


        configuracaoTipoPergunta.hidden =
            nivelSelecionado !== "2";


        limparMensagem();

    }


    // =====================================================
    // 6. SELECIONAR TODOS OS GRAUS
    // =====================================================

    function selecionarTodosOsGraus() {

        const caixasDeGraus =
            document.querySelectorAll(
                'input[name="grausEstudo"]'
            );


        const todosEstaoSelecionados =
            Array.from(caixasDeGraus).every(
                caixa => caixa.checked
            );


        caixasDeGraus.forEach(caixa => {
            caixa.checked = !todosEstaoSelecionados;
        });


        atualizarTextoBotaoGraus();

        limparMensagem();

    }


    function atualizarTextoBotaoGraus() {

        const caixasDeGraus =
            Array.from(
                document.querySelectorAll(
                    'input[name="grausEstudo"]'
                )
            );


        const todosSelecionados =
            caixasDeGraus.length > 0 &&
            caixasDeGraus.every(caixa => caixa.checked);


        botaoSelecionarTodos.textContent =
            todosSelecionados
                ? "Desmarcar todos"
                : "Selecionar todos";

    }


    // =====================================================
    // 7. LER A CONFIGURAÇÃO ESCOLHIDA
    // =====================================================

    function obterConfiguracaoEstudo() {

        const modo =
            document.querySelector(
                'input[name="modoEstudo"]:checked'
            )?.value;


        const nivel =
            document.querySelector(
                'input[name="nivelEstudo"]:checked'
            )?.value;


        const tipoPergunta =
            document.querySelector(
                'input[name="tipoPergunta"]:checked'
            )?.value;


        const graus =
            Array.from(
                document.querySelectorAll(
                    'input[name="grausEstudo"]:checked'
                )
            ).map(caixa => Number(caixa.value));


        return {
            modo,
            tonica: modo === "especifica"
                ? seletorEscala.value
                : null,
            nivel: Number(nivel),
            tipoPergunta,
            graus
        };

    }


    // =====================================================
    // 8. VALIDAR A CONFIGURAÇÃO
    // =====================================================

    function validarConfiguracao(configuracao) {

        if (
            configuracao.modo === "especifica" &&
            !configuracao.tonica
        ) {
            return "Selecione a tonalidade que deseja estudar.";
        }


        if (configuracao.graus.length === 0) {
            return "Selecione pelo menos um grau para estudar.";
        }


        if (![1, 2].includes(configuracao.nivel)) {
            return "Selecione um nível de dificuldade válido.";
        }


        if (
            configuracao.nivel === 2 &&
            !["nota", "grau", "ambos"].includes(
                configuracao.tipoPergunta
            )
        ) {
            return "Selecione o tipo de pergunta.";
        }


        return null;

    }


    // =====================================================
    //  função para obter as notas disponíveis
    // =====================================================
    
    function obterNotasDisponiveis() {

        const cifras = new Set();

        tonalidades.forEach(tonalidade => {

            const escala = gerarEscala(
                tonalidade.cifra,
                tiposDeEscala.maior
            );

            if (!escala || !Array.isArray(escala.graus)) {
                return;
            }

            escala.graus.forEach(item => {

                const cifra =
                    typeof item.nota === "string"
                        ? item.nota
                        : item.nota?.cifra;

                if (cifra) {
                    cifras.add(cifra);
                }

            });

        });

        return [...cifras];
    }


    // =====================================================
    //  função para corrigir as notas no estudo
    // =====================================================

    function corrigirEstudo(respostas, escala, grausSelecionados) {

        const areaExercicio =
            document.getElementById("areaExercicio");

        const conteudoResultado =
            document.getElementById("conteudoResultado");

        const resultadoEstudo =
            document.getElementById("resultadoEstudo");

        const configuracaoEstudo =
            document.getElementById("configuracaoEstudo");

        const conteudoExercicio =
            document.getElementById("conteudoExercicio");

        if (
            !areaExercicio ||
            !conteudoResultado ||
            !resultadoEstudo ||
            !configuracaoEstudo ||
            !conteudoExercicio
        ) {
            console.error(
                "Estudo de Graus: elementos do resultado não encontrados."
            );
            return;
        }

        let acertos = 0;
        let erros = 0;

        const resultados = grausSelecionados.map(numeroGrau => {

            const grauCorreto = escala.graus.find(
                item => Number(item.grau) === numeroGrau
            );

            const notaCorreta =
                typeof grauCorreto?.nota === "string"
                    ? grauCorreto.nota
                    : grauCorreto?.nota?.cifra;

            const respostaUsuario = respostas[numeroGrau];

            const correto = respostaUsuario === notaCorreta;

            if (correto) {
                acertos++;
            } else {
                erros++;
            }

            return {
                grau: numeroGrau,
                respostaUsuario,
                notaCorreta,
                correto
            };
        });

        const titulo = document.createElement("h2");
        titulo.textContent = "Resultado do estudo";

        const resumo = document.createElement("p");
        resumo.textContent =
            `Você acertou ${acertos} de ${grausSelecionados.length} questões.`;

        const percentual = document.createElement("p");
        const aproveitamento =
            grausSelecionados.length > 0
                ? Math.round(
                    (acertos / grausSelecionados.length) * 100
                )
                : 0;

        percentual.textContent =
            `Aproveitamento: ${aproveitamento}%`;

        const resumoErros = document.createElement("p");
        resumoErros.textContent =
            `Acertos: ${acertos} | Erros: ${erros}`;

        const tabela = document.createElement("table");
        tabela.className = "tabela-estudo-graus";

        const thead = document.createElement("thead");
        const linhaCabecalho = document.createElement("tr");

        ["Grau", "Sua resposta", "Resposta correta", "Resultado"]
            .forEach(texto => {

                const th = document.createElement("th");
                th.scope = "col";
                th.textContent = texto;

                linhaCabecalho.appendChild(th);
            });

        thead.appendChild(linhaCabecalho);

        const tbody = document.createElement("tbody");

        resultados.forEach(item => {

            const linha = document.createElement("tr");

            const valores = [
                `${item.grau}º grau`,
                item.respostaUsuario,
                item.notaCorreta,
                item.correto ? "Correto" : "Incorreto"
            ];

            valores.forEach((valor, indice) => {

                const celula = document.createElement("td");
                celula.textContent = valor ?? "—";

                if (indice === 3) {
                    celula.className = item.correto
                        ? "resposta-correta"
                        : "resposta-incorreta";
                }

                linha.appendChild(celula);
            });

            tbody.appendChild(linha);
        });

        tabela.append(thead, tbody);

        const botaoNovoEstudo =
            document.createElement("button");

        botaoNovoEstudo.type = "button";
        botaoNovoEstudo.className = "botao-principal";
        botaoNovoEstudo.textContent = "Novo estudo";

        botaoNovoEstudo.addEventListener("click", () => {

            resultadoEstudo.hidden = true;
            conteudoResultado.replaceChildren();

            areaExercicio.hidden = true;
            conteudoExercicio.replaceChildren();

            configuracaoEstudo.hidden = false;

            limparMensagem();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        conteudoResultado.replaceChildren(
            titulo,
            resumo,
            percentual,
            resumoErros,
            tabela,
            botaoNovoEstudo
        );

        areaExercicio.hidden = true;
        resultadoEstudo.hidden = false;

        console.log("Correção do exercício:", resultados);
    }



    // =====================================================
    // 9. BOTÃO INICIAR — VALIDAÇÃO NESTA ETAPA
    // =====================================================

    

    function iniciarEstudo() {

        limparMensagem();

        const configuracao = obterConfiguracaoEstudo();

        const erro = validarConfiguracao(configuracao);

        if (erro) {
            mostrarMensagem(erro);
            return;
        }


        

        if (
            configuracao.nivel === 2 &&
            !["grau", "nota", "ambos"].includes(configuracao.tipoPergunta)
        ) {
            mostrarMensagem(
                "Selecione um dos tipos de pergunta disponíveis no Nível 2."
            );
            return;
        }




        // Escolher a tonalidade do exercício.
        let tonica = configuracao.tonica;

        if (configuracao.modo === "aleatoria") {

            const indiceAleatorio =
                Math.floor(Math.random() * tonalidades.length);

            tonica = tonalidades[indiceAleatorio].cifra;
        }

        // Verificar se as funções e os dados musicais existem.
        if (
            typeof gerarEscala !== "function" ||
            typeof tiposDeEscala === "undefined" ||
            !tiposDeEscala.maior
        ) {
            console.error(
                "Estudo de Graus: função gerarEscala ou tipo de escala maior não encontrado."
            );

            mostrarMensagem(
                "Não foi possível acessar as funções de teoria musical."
            );
            return;
        }

        // Gerar a escala com as regras musicais do projeto.
        const escala = gerarEscala(
            tonica,
            tiposDeEscala.maior
        );

        if (
            !escala ||
            !Array.isArray(escala.graus) ||
            escala.graus.length !== 7
        ) {
            console.error(
                "Estudo de Graus: a escala gerada não possui os sete graus esperados.",
                escala
            );

            mostrarMensagem(
                "Não foi possível gerar os sete graus da escala."
            );
            return;
        }

        

        if (configuracao.nivel === 2) {
            const areaExercicio = document.getElementById("areaExercicio");
            const configuracaoEstudo = document.getElementById("configuracaoEstudo");
            const resultadoEstudo = document.getElementById("resultadoEstudo");

            if (configuracao.tipoPergunta === "grau") {
                renderizarPerguntaIdentificarGrau(
                    escala,
                    configuracao.graus
                );
            } else if (configuracao.tipoPergunta === "nota") {
                renderizarPerguntaIdentificarNota(
                    escala,
                    configuracao.graus
                );
            } else if (configuracao.tipoPergunta === "ambos") {
                renderizarPerguntaIdentificarNotaEGrau(
                    escala,
                    configuracao.graus
                );
            }

            configuracaoEstudo.hidden = true;
            resultadoEstudo.hidden = true;
            areaExercicio.hidden = false;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            return;
        }


        // Montar a tabela.
        const notasDisponiveis = obterNotasDisponiveis();

        const estadoExercicio = renderizarTabelaEstudoGraus(
            escala,
            configuracao.graus,
            notasDisponiveis,
            corrigirEstudo
        );

        console.log(
            "Estado inicial do exercício:",
            estadoExercicio.obterRespostas()
        );

        console.log(
            "Notas disponíveis:",
            notasDisponiveis
        );

        // Exibir a área do exercício e ocultar a configuração.
        document.getElementById("configuracaoEstudo").hidden = true;
        document.getElementById("areaExercicio").hidden = false;
        document.getElementById("resultadoEstudo").hidden = true;

        console.log("Escala gerada para o exercício:", escala);
        console.log("Graus selecionados:", configuracao.graus);
    }




    // =====================================================
    // 10. MENSAGENS
    // =====================================================

    function mostrarMensagem(texto) {

        mensagemConfiguracao.textContent = texto;
        mensagemConfiguracao.hidden = false;

    }


    function limparMensagem() {

        mensagemConfiguracao.textContent = "";
        mensagemConfiguracao.hidden = true;

    }


    // =====================================================
    // 11. EVENTOS
    // =====================================================

    document.querySelectorAll(
        'input[name="modoEstudo"]'
    ).forEach(caixa => {

        caixa.addEventListener(
            "change",
            atualizarModoEstudo
        );

    });


    document.querySelectorAll(
        'input[name="nivelEstudo"]'
    ).forEach(caixa => {

        caixa.addEventListener(
            "change",
            atualizarNivelEstudo
        );

    });


    document.querySelectorAll(
        'input[name="grausEstudo"]'
    ).forEach(caixa => {

        caixa.addEventListener("change", () => {

            atualizarTextoBotaoGraus();
            limparMensagem();

        });

    });


    seletorEscala.addEventListener(
        "change",
        limparMensagem
    );


    document.querySelectorAll(
        'input[name="tipoPergunta"]'
    ).forEach(caixa => {

        caixa.addEventListener(
            "change",
            limparMensagem
        );

    });


    botaoSelecionarTodos.addEventListener(
        "click",
        selecionarTodosOsGraus
    );


    botaoIniciar.addEventListener(
        "click",
        iniciarEstudo
    );


    // =====================================================
    // 12. INICIALIZAÇÃO
    // =====================================================

    preencherSeletorEscala();

    atualizarModoEstudo();

    atualizarNivelEstudo();

    atualizarTextoBotaoGraus();


    console.log(
        "Estudo de Graus: configuração inicializada."
    );

}
