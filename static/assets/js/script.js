document.getElementById('carregar').addEventListener('click', async () => {
    const res = await fetch('/api/perguntas');
    const data = await res.json();
    document.getElementById('saida').textContent = JSON.stringify(data, null, 2);
});
