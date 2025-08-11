const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "?",
        alternativas: [
            {Qual é a melhor maneira de resolver um pequeno desentendimento com um familiar?
                texto: "Falar calmamente e ouvir a opinião da outra pessoa!", 
",
                afirmacao: "Isso ótima resposta."
            },
            {
                texto: "Ignorar os problemas pode fazer com que eles se tornem maiores e causem ressentimento ao longo do tempo.",
                afirmacao: "opção errada."
            }
        ]
    },
    {
        enunciado: "Como podemos mostrar apoio a um familiar que está com dificuldades?",
        alternativas: [
            {
                texto: "Oferecer-se para ajudar de forma prática, como preparar uma refeição ou ouvir o que ele tem a dizer.
.",
                afirmacao: "Isso ótima resposta."
            },
            {
                texto: "Evitar a pessoa para não ajudar.",
                afirmaca: "opção errada."
            }
        ]
    },
    {
        enunciado: " Por que é importante respeitar o espaço pessoal e a privacidade dos seus familiares?",
        alternativas: [
            {
                texto: "Para que todos se sintam seguros e valorizados como indivíduos.",
                afirmacao: "Isso ótima resposta."
            },
            {
                texto: "O respeito pela privacidade é uma regra que deve ser seguida por todos, independentemente da idade ou hierarquia familiar..",
                afirmacao: "opção errada."
            }
        ]
    },
    {
        enunciado: "O que significa 'tempo de qualidade' em família?",
        alternativas: [
            {
                texto: "Fazer atividades divertidas juntos, com a atenção voltada uns para os outros."
                afirmacao: "Isso ótima resposta."
            },
            {
                texto: "ninguem interaja.",
                afirmacao: "opção errada!"
            }
        ]
    },
    {
        enunciado: "O que você deve fazer se um familiar tiver uma opinião diferente da sua? ",
        alternativas: [
            {
                texto: "Ouvir o ponto de vista dele e respeitar a sua opinião, mesmo que não concorde..",
                afirmacao: "Isso ótima resposta."
            },
            {
                texto: "Tentar convencê-lo de que a sua opinião é a única correta.",
                afirmacao: "opção errada. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
