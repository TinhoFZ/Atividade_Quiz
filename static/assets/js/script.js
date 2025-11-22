const carregar = document.getElementById('carregar');
const pergunta = document.querySelector('#pergunta');
const opcoes = document.querySelector('#opcoes');

let perguntaAtual = 0;

async function mudarPergunta() {
    const res = await fetch('/api/perguntas');
    const data = await res.json();
    const questionario = data[perguntaAtual]; 
    pergunta.innerText = questionario.pergunta;
    console.log(questionario)
    const opcoesAtuais = [ questionario.opcao_0, questionario.opcao_1, questionario.opcao_2, questionario.opcao_3 ];
    Array.from(opcoes.children).forEach((opcao, index) => {
        opcao.innerText = opcoesAtuais[index];

        opcao.addEventListener('click', () => {
            if(opcao.innerText == opcoesAtuais[questionario.opcao_certa]) {
                console.log("sucesso!")
            }
        })
    });
}

mudarPergunta();