import { usuarios, pontuacoes } from './data.json';

const buttonPontuacao = document.querySelector('#button-pontuacao');

popupHtml = `
    ${pontuacoes.forEach(element => {

    })}
    <button class="fechar-popup">Fechar</button>
    `

function createPopup(html) {
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';

    const popup = document.createElement('div');
    popup.className = 'popup-box';
    popup.innerHTML = html;

    const buttonsContainer = popup.querySelector('#popup-buttons');
    const buttons = buttonsContainer.querySelectorAll('button');
    const contents = popup.querySelectorAll('p');

    buttons.forEach(button => {
        createClickEvent(button, contents);
    });

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    const closeBtn = popup.querySelector('.close-popup');
    if (closeBtn) closeBtn.addEventListener('click', () => overlay.remove());
}

buttonPontuacao.addEventListener('click', () => createPopup(popupHtml));