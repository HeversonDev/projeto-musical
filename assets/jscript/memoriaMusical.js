// tebela das notas

const notas = [
    {
        cifra: "C",
        letra: "C",
        nome: "Dó",
        posicaoCromatica: 0,
        tipo: "natural"
    },
    {
        cifra: "C#",
        letra: "C",
        nome: "Dó Sustenido",
        posicaoCromatica: 1,
        tipo: "sustenido",
        bemol: "Db"
    },
    {
        cifra: "Db",
        letra: "D",
        nome: "Ré Bemol",
        posicaoCromatica: 1,
        tipo: "bemol",
        sustenido: "C#"
    },
    {
        cifra: "D",
        letra: "D",
        nome: "Ré",
        posicaoCromatica: 2,
        tipo: "natural"
    },
    {
        cifra: "D#",
        letra: "D",
        nome: "Ré Sustenido",
        posicaoCromatica: 3,
        tipo: "sustenido",
        bemol: "Eb"
    },
    {
        cifra: "Eb",
        letra: "E",
        nome: "Mi Bemol",
        posicaoCromatica: 3,
        tipo: "bemol",
        sustenido: "D#"
    },
    {
        cifra: "E",
        letra: "E",
        nome: "Mi",
        posicaoCromatica: 4,
        tipo: "natural"
    },
    {
        cifra: "E#",
        letra: "E",
        nome: "Mi Sustenido",
        posicaoCromatica: 5,
        tipo: "sustenido",
        bemol: "F"
    },
    {
        cifra: "Fb",
        letra: "F",
        nome: "Fá Bemol",
        posicaoCromatica: 4,
        tipo: "bemol",
        sustenido: "E"
    },
    {
        cifra: "F",
        letra: "F",
        nome: "Fá",
        posicaoCromatica: 5,
        tipo: "natural"
    },
    {
        cifra: "F#",
        letra: "F",
        nome: "Fá Sustenido",
        posicaoCromatica: 6,
        tipo: "sustenido",
        bemol: "Gb"
    },
    {
        cifra: "Gb",
        letra: "G",
        nome: "Sol Bemol",
        posicaoCromatica: 6,
        tipo: "bemol",
        sustenido: "F#"
    },
    {
        cifra: "G",
        letra: "G",
        nome: "Sol",
        posicaoCromatica: 7,
        tipo: "natural"
    },
    {
        cifra: "G#",
        letra: "G",
        nome: "Sol Sustenido",
        posicaoCromatica: 8,
        tipo: "sustenido",
        bemol: "Ab"
    },
    {
        cifra: "Ab",
        letra: "A",
        nome: "Lá Bemol",
        posicaoCromatica: 8,
        tipo: "bemol",
        sustenido: "G#"
    },
    {
        cifra: "A",
        letra: "A",
        nome: "Lá",
        posicaoCromatica: 9,
        tipo: "natural"
    },
    {
        cifra: "A#",
        letra: "A",
        nome: "Lá Sustenido",
        posicaoCromatica: 10,
        tipo: "sustenido",
        bemol: "Bb"
    },
    {
        cifra: "Bb",
        letra: "B",
        nome: "Si Bemol",
        posicaoCromatica: 10,
        tipo: "bemol",
        sustenido: "A#"
    },
    {
        cifra: "B",
        letra: "B",
        nome: "Si",
        posicaoCromatica: 11,
        tipo: "natural"
    },
    {
        cifra: "B#",
        letra: "B",
        nome: "Si Sustenido",
        posicaoCromatica: 0,
        tipo: "sustenido",
        bemol: "C"
    },

    {
        cifra: "Cb",
        letra: "C",
        nome: "Dó Bemol",
        posicaoCromatica: 11,
        tipo: "bemol",
        sustenido: "B"
    }
];


// posição cromática das notas

const cromatica = [
    ["C", "B#"],
    ["C#", "Db"],
    ["D"],
    ["D#", "Eb"],
    ["E", "Fb"],
    ["F", "E#"],
    ["F#", "Gb"],
    ["G"],
    ["G#", "Ab"],
    ["A"],
    ["A#", "Bb"],
    ["B", "Cb"]
];

// notas naturais

const notasNaturais = [
    "C",
    "D",
    "E",
    "F",
    "G",
    "A",
    "B"
];



// intervalos

const intervalos = [

    // ==========================================
    // 1ª — UNÍSSONO
    // ==========================================

    {
        numero: 1,
        nome: "Uníssono Justo",
        abreviacao: "1J",
        semitons: 0,
        qualidade: "justo",
        tipo: "justo",
        simples: true
    },

    {
        numero: 1,
        nome: "Uníssono Aumentado",
        abreviacao: "1A",
        semitons: 1,
        qualidade: "aumentado",
        tipo: "justo",
        simples: true
    },

    // ==========================================
    // 2ª — SEGUNDA
    // ==========================================

    {
        numero: 2,
        nome: "Segunda Diminuta",
        abreviacao: "2d",
        semitons: 0,
        qualidade: "diminuto",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 2,
        nome: "Segunda Menor",
        abreviacao: "2m",
        semitons: 1,
        qualidade: "menor",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 2,
        nome: "Segunda Maior",
        abreviacao: "2M",
        semitons: 2,
        qualidade: "maior",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 2,
        nome: "Segunda Aumentada",
        abreviacao: "2A",
        semitons: 3,
        qualidade: "aumentado",
        tipo: "maiorMenor",
        simples: true
    },

    // ==========================================
    // 3ª — TERÇA
    // ==========================================

    {
        numero: 3,
        nome: "Terça Diminuta",
        abreviacao: "3d",
        semitons: 2,
        qualidade: "diminuto",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 3,
        nome: "Terça Menor",
        abreviacao: "3m",
        semitons: 3,
        qualidade: "menor",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 3,
        nome: "Terça Maior",
        abreviacao: "3M",
        semitons: 4,
        qualidade: "maior",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 3,
        nome: "Terça Aumentada",
        abreviacao: "3A",
        semitons: 5,
        qualidade: "aumentado",
        tipo: "maiorMenor",
        simples: true
    },

    // ==========================================
    // 4ª — QUARTA
    // ==========================================

    {
        numero: 4,
        nome: "Quarta Diminuta",
        abreviacao: "4d",
        semitons: 4,
        qualidade: "diminuto",
        tipo: "justo",
        simples: true
    },

    {
        numero: 4,
        nome: "Quarta Justa",
        abreviacao: "4J",
        semitons: 5,
        qualidade: "justo",
        tipo: "justo",
        simples: true
    },

    {
        numero: 4,
        nome: "Quarta Aumentada",
        abreviacao: "4A",
        semitons: 6,
        qualidade: "aumentado",
        tipo: "justo",
        simples: true
    },

    // ==========================================
    // 5ª — QUINTA
    // ==========================================

    {
        numero: 5,
        nome: "Quinta Diminuta",
        abreviacao: "5d",
        semitons: 6,
        qualidade: "diminuto",
        tipo: "justo",
        simples: true
    },

    {
        numero: 5,
        nome: "Quinta Justa",
        abreviacao: "5J",
        semitons: 7,
        qualidade: "justo",
        tipo: "justo",
        simples: true
    },

    {
        numero: 5,
        nome: "Quinta Aumentada",
        abreviacao: "5A",
        semitons: 8,
        qualidade: "aumentado",
        tipo: "justo",
        simples: true
    },

    // ==========================================
    // 6ª — SEXTA
    // ==========================================

    {
        numero: 6,
        nome: "Sexta Diminuta",
        abreviacao: "6d",
        semitons: 7,
        qualidade: "diminuto",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 6,
        nome: "Sexta Menor",
        abreviacao: "6m",
        semitons: 8,
        qualidade: "menor",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 6,
        nome: "Sexta Maior",
        abreviacao: "6M",
        semitons: 9,
        qualidade: "maior",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 6,
        nome: "Sexta Aumentada",
        abreviacao: "6A",
        semitons: 10,
        qualidade: "aumentado",
        tipo: "maiorMenor",
        simples: true
    },

    // ==========================================
    // 7ª — SÉTIMA
    // ==========================================

    {
        numero: 7,
        nome: "Sétima Diminuta",
        abreviacao: "7d",
        semitons: 9,
        qualidade: "diminuto",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 7,
        nome: "Sétima Menor",
        abreviacao: "7m",
        semitons: 10,
        qualidade: "menor",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 7,
        nome: "Sétima Maior",
        abreviacao: "7M",
        semitons: 11,
        qualidade: "maior",
        tipo: "maiorMenor",
        simples: true
    },

    {
        numero: 7,
        nome: "Sétima Aumentada",
        abreviacao: "7A",
        semitons: 12,
        qualidade: "aumentado",
        tipo: "maiorMenor",
        simples: true
    },

    // ==========================================
    // 8ª — OITAVA
    // ==========================================

    {
        numero: 8,
        nome: "Oitava Diminuta",
        abreviacao: "8d",
        semitons: 11,
        qualidade: "diminuto",
        tipo: "justo",
        simples: true
    },

    {
        numero: 8,
        nome: "Oitava Justa",
        abreviacao: "8J",
        semitons: 12,
        qualidade: "justo",
        tipo: "justo",
        simples: true
    },

    {
        numero: 8,
        nome: "Oitava Aumentada",
        abreviacao: "8A",
        semitons: 13,
        qualidade: "aumentado",
        tipo: "justo",
        simples: true
    }

];


// estruturando as escalas musicais

const tiposDeEscala = {
    maior: {
        nome: "Escala Maior",
        nomeCurto: "Maior",
        quantidadeNotas: 7,

        intervalos: [
            "1J",
            "2M",
            "3M",
            "4J",
            "5J",
            "6M",
            "7M"
        ],

        funcoesGraus: {
            1: "Tônica",
            2: "Supertônica",
            3: "Mediante",
            4: "Subdominante",
            5: "Dominante",
            6: "Superdominante",
            7: "Sensível"
        }
    }
};


// estruturando a harmonia musical

const tiposDeAcorde = {

    maior: {
        nome: "Acorde Maior",
        nomeCurto: "Maior",
        simbolo: "",
        intervalos: [
            "1J",
            "3M",
            "5J"
        ]
    },

    menor: {
        nome: "Acorde Menor",
        nomeCurto: "Menor",
        simbolo: "m",
        intervalos: [
            "1J",
            "3m",
            "5J"
        ]
    },

    diminuto: {
        nome: "Acorde Diminuto",
        nomeCurto: "Diminuto",
        simbolo: "°",
        intervalos: [
            "1J",
            "3m",
            "5d"
        ]
    },

    aumentado: {
        nome: "Acorde Aumentado",
        nomeCurto: "Aumentado",
        simbolo: "+",
        intervalos: [
            "1J",
            "3M",
            "5A"
        ]
    }

};



// organização base de instrumentos

const instrumentos = {

// violão

    violao: {

        nome: "Violão",

        quantidadeCordas: 6,

        afinacao: [
            {
                corda: 6,
                nota: "E",
                oitava: 2
            },
            {
                corda: 5,
                nota: "A",
                oitava: 2
            },
            {
                corda: 4,
                nota: "D",
                oitava: 3
            },
            {
                corda: 3,
                nota: "G",
                oitava: 3
            },
            {
                corda: 2,
                nota: "B",
                oitava: 3
            },
            {
                corda: 1,
                nota: "E",
                oitava: 4
            }
        ]

    }

};