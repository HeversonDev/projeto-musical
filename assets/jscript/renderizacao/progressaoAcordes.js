(function () {
    "use strict";

    function criarElemento(nome, classe, texto) {
        const elemento = document.createElement(nome);
        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function renderizarProgressao({ campo, tonalidade, progressao, mostrarGraus, mostrarCifras }) {
        const area = document.getElementById("areaProgressao");
        const titulo = document.getElementById("tituloProgressao");
        const descricao = document.getElementById("descricaoProgressao");
        const cards = document.getElementById("cardsProgressao");
        if (!area || !titulo || !descricao || !cards) {
            throw new Error("Os elementos de visualização da progressão não foram encontrados.");
        }
        if (!campo || !Array.isArray(campo.graus) || campo.graus.length !== 7) {
            throw new Error("O motor musical não retornou os sete graus do campo harmônico.");
        }
        if (!mostrarGraus && !mostrarCifras) {
            throw new Error("Pelo menos uma opção de exibição precisa estar ativa.");
        }

        const itens = progressao.graus.map(grau => {
            const itemCampo = campo.graus.find(item => Number(item.grau) === grau);
            if (!itemCampo || !itemCampo.acorde || typeof itemCampo.acorde.nome !== "string") {
                throw new Error(`O acorde do grau ${grau} não foi encontrado no campo harmônico.`);
            }
            return { grau, acorde: itemCampo.acorde.nome };
        });

        titulo.textContent = `${tonalidade} maior`;
        descricao.textContent = `Progressão ${progressao.simbolos.join(" – ")}`;
        cards.replaceChildren(...itens.map(item => {
            const card = criarElemento("article", "card-acorde");
            const simboloGrau = progressao.simbolos[progressao.graus.indexOf(item.grau)];
            const areaGrau = criarElemento("div", `area-grau${mostrarGraus ? "" : " oculto"}`);
            const grau = criarElemento("span", "grau-card", simboloGrau);
            grau.setAttribute("aria-hidden", String(!mostrarGraus));
            areaGrau.appendChild(grau);

            const areaCifra = criarElemento("div", `area-cifra${mostrarCifras ? "" : " oculto"}`);
            const cifra = criarElemento("span", "cifra-card", item.acorde);
            cifra.setAttribute("aria-hidden", String(!mostrarCifras));
            areaCifra.appendChild(cifra);

            card.append(areaGrau, areaCifra);
            card.setAttribute("aria-label", [
                mostrarGraus ? simboloGrau : null,
                mostrarCifras ? item.acorde : null
            ].filter(Boolean).join(" · "));
            return card;
        }));
        area.hidden = false;
    }

    window.progressaoAcordesRenderizacao = { renderizarProgressao };
})();
