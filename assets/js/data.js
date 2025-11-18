export let usuarios;
export let pontuacoes;
export let perguntas;

fetch('assets/data.json')
    .then(res => res.json())
    .then(json => {
        usuarios = json.usuarios;
        pontuacoes = json.pontuacoes;
        perguntas = json.perguntas;
        
        mudarPergunta();
    })