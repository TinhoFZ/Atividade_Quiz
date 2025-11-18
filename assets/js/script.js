import { perguntas } from './data.json';

const pontos = document.querySelector('#pontos');
const pergunta = document.querySelector('#pergunta');
const opcoes = document.querySelector('#opcoes');

let perguntaAtual = 0;

function mudarPergunta() {
    if(perguntas[perguntaAtual]) {
        pergunta.innerText = perguntas[perguntaAtual].questao;
        Array.from(opcoes.children).forEach((element, index) => {
            let opcaoAtual = perguntas[perguntaAtual];
            let numeroAtual = index + 1;

            if(opcaoAtual["opcao" + numeroAtual]) {
                element.innerText = opcaoAtual["opcao" + numeroAtual];
            } else {
                element.addEventListener('click', () => { 
                    pontos.children[1].innerText ++;
                    perguntaAtual ++;
                    mudarPergunta()
                });
                element.innerText = opcaoAtual["opcaoCorreta"];
            }
        });
    }
}